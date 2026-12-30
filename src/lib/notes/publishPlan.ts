/**
 * What `npm run notes:publish` writes to `notes_chapters` (migration 0376, ARCHITECTURE_SPEC.md
 * 1.2). Pure: the script reads the registry and the table, this decides.
 *
 * A chapter's text is its content file's (serializeChapterContent, the same writer the build
 * uses), so the database row and the file can be compared by hash alone.
 */
import { createHash } from "node:crypto";
import { contentFileName, parseContentFileName } from "./contentFiles";
import type { NotesAltLang } from "./translation";

export type PublishRow = {
  subjectRoute: string;
  chapterSlug: string;
  /** Set on a chapter in a second language, which goes to `notes_chapter_translations` (0397). */
  lang?: NotesAltLang;
  text: string;
  sha256: string;
  /** The chapter's summary (migration 0379, src/lib/notes/chapterMeta.ts) and its hash; absent for callers that give none. */
  metaText?: string;
  metaSha256?: string;
};
export type RemoteChapter = { subjectRoute: string; chapterSlug: string; lang?: NotesAltLang; sha256: string; metaSha256?: string | null };
export type ChapterKey = { subjectRoute: string; chapterSlug: string };
export type RowKey = ChapterKey & { lang?: NotesAltLang };

export type NotesPublishPlan = {
  inserts: PublishRow[];
  updates: PublishRow[];
  /** Rows whose content is current but whose summary changed or is missing. No page reads it, so no refresh. */
  metaUpdates: PublishRow[];
  unchanged: number;
  /** Rows for chapters the registry no longer has. Deleted only with --prune. */
  removals: RowKey[];
};

export const sha256Hex = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

const keyOf = (k: RowKey) => contentFileName(k.subjectRoute, k.chapterSlug, k.lang);
const byKey = (a: RowKey, b: RowKey) => keyOf(a).localeCompare(keyOf(b));

/**
 * The rows to publish, from the content files' map (name -> text, buildContentFiles). Throws on
 * a name that is not `<subject>/<chapter>.json`, and on text that would not reach the database
 * unchanged: the row goes through the API as parsed JSON and is stored as re-serialized, so only
 * text that is already JSON.stringify's own output keeps its hash.
 */
export function publishRowsFromFiles(files: ReadonlyMap<string, string>, metas?: ReadonlyMap<string, string>): PublishRow[] {
  const rows: PublishRow[] = [];
  const assertStoredUnchanged = (name: string, text: string, what: string) => {
    if (JSON.stringify(JSON.parse(text)) !== text) {
      throw new Error(`notes publish ${name}: the ${what} is not in JSON.stringify's own form, so the database would store it changed`);
    }
  };
  for (const [name, text] of files) {
    const f = parseContentFileName(name);
    if (!f) throw new Error(`notes publish: "${name}" is not a chapter file name (<subject>/<chapter>.json)`);
    assertStoredUnchanged(name, text, "text");
    const row: PublishRow = { subjectRoute: f.subjectRoute, chapterSlug: f.chapterSlug, ...(f.lang === "en" ? {} : { lang: f.lang }), text, sha256: sha256Hex(text) };
    // The summary is the English chapter's: V's lists read names and structure, which a translation shares.
    if (metas && f.lang === "en") {
      const metaText = metas.get(name);
      if (metaText === undefined) throw new Error(`notes publish ${name}: no summary for this chapter`);
      assertStoredUnchanged(name, metaText, "summary");
      row.metaText = metaText;
      row.metaSha256 = sha256Hex(metaText);
    }
    rows.push(row);
  }
  return rows.sort(byKey);
}

/** New and changed chapters to write, how many are already current, and rows no chapter owns. */
export function planNotesPublish(local: readonly PublishRow[], remote: readonly RemoteChapter[]): NotesPublishPlan {
  const remoteByKey = new Map(remote.map((r) => [keyOf(r), r]));
  const localKeys = new Set(local.map(keyOf));
  const inserts: PublishRow[] = [];
  const updates: PublishRow[] = [];
  const metaUpdates: PublishRow[] = [];
  let unchanged = 0;
  for (const row of [...local].sort(byKey)) {
    const have = remoteByKey.get(keyOf(row));
    if (have === undefined) inserts.push(row);
    else if (have.sha256 !== row.sha256) updates.push(row);
    else if (row.metaSha256 !== undefined && have.metaSha256 !== row.metaSha256) metaUpdates.push(row);
    else unchanged++;
  }
  const removals = remote
    .filter((r) => !localKeys.has(keyOf(r)))
    .map(({ subjectRoute, chapterSlug, lang }) => ({ subjectRoute, chapterSlug, ...(lang ? { lang } : {}) }))
    .sort(byKey);
  return { inserts, updates, metaUpdates, unchanged, removals };
}

/**
 * The chapters whose pages a publish changed: every row written, and every row deleted when pruned.
 * Once each: a chapter's refresh covers its pages in every language (refreshPaths.ts).
 */
export function chaptersToRefresh(plan: NotesPublishPlan, opts: { pruned: boolean }): ChapterKey[] {
  const rows: RowKey[] = [...plan.inserts, ...plan.updates, ...(opts.pruned ? plan.removals : [])];
  const keys = new Map(rows.map(({ subjectRoute, chapterSlug }) => [`${subjectRoute}/${chapterSlug}`, { subjectRoute, chapterSlug }]));
  return [...keys.values()].sort(byKey);
}
