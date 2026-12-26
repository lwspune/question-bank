/**
 * What `npm run notes:publish` writes to `notes_chapters` (migration 0376, ARCHITECTURE_SPEC.md
 * 1.2). Pure: the script reads the registry and the table, this decides.
 *
 * A chapter's text is its content file's (serializeChapterContent, the same writer the build
 * uses), so the database row and the file can be compared by hash alone.
 */
import { createHash } from "node:crypto";

export type PublishRow = {
  subjectRoute: string;
  chapterSlug: string;
  text: string;
  sha256: string;
  /** The chapter's summary (migration 0378, src/lib/notes/chapterMeta.ts) and its hash; absent for callers that give none. */
  metaText?: string;
  metaSha256?: string;
};
export type RemoteChapter = { subjectRoute: string; chapterSlug: string; sha256: string; metaSha256?: string | null };
export type ChapterKey = { subjectRoute: string; chapterSlug: string };

export type NotesPublishPlan = {
  inserts: PublishRow[];
  updates: PublishRow[];
  /** Rows whose content is current but whose summary changed or is missing. No page reads it, so no refresh. */
  metaUpdates: PublishRow[];
  unchanged: number;
  /** Rows for chapters the registry no longer has. Deleted only with --prune. */
  removals: ChapterKey[];
};

const FILE = /^([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)\.json$/;

export const sha256Hex = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

const keyOf = (k: ChapterKey) => `${k.subjectRoute}/${k.chapterSlug}`;
const byKey = (a: ChapterKey, b: ChapterKey) => keyOf(a).localeCompare(keyOf(b));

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
    const m = FILE.exec(name);
    if (!m) throw new Error(`notes publish: "${name}" is not a chapter file name (<subject>/<chapter>.json)`);
    assertStoredUnchanged(name, text, "text");
    const row: PublishRow = { subjectRoute: m[1], chapterSlug: m[2], text, sha256: sha256Hex(text) };
    if (metas) {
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
    .map(({ subjectRoute, chapterSlug }) => ({ subjectRoute, chapterSlug }))
    .sort(byKey);
  return { inserts, updates, metaUpdates, unchanged, removals };
}

/** The chapters whose pages a publish changed: every row written, and every row deleted when pruned. */
export function chaptersToRefresh(plan: NotesPublishPlan, opts: { pruned: boolean }): ChapterKey[] {
  const keys = [...plan.inserts, ...plan.updates].map(({ subjectRoute, chapterSlug }) => ({ subjectRoute, chapterSlug }));
  if (opts.pruned) keys.push(...plan.removals);
  return keys.sort(byKey);
}
