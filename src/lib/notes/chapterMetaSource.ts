/**
 * Every notes chapter's SUMMARY (src/lib/notes/chapterMeta.ts), read from `notes_chapters.meta`
 * (migration 0378, ARCHITECTURE_SPEC.md 1.6). V's concept and chapter lists are built from it, so a
 * renamed concept reaches V at the next publish, with no generated file and no deploy.
 *
 * One read of about 2 MB (every row's summary, never the content), kept for 10 minutes per server,
 * so a publish shows within that window. Callers that ask at once share one read. A failed refresh
 * serves the last good copy (logged); only a server that has never read one throws, and the next
 * call tries again. A row whose summary does not parse is left out (logged): one bad chapter must
 * not take V's whole list down.
 *
 * Every environment reads the database, including `next dev`: a concept renamed in a `.ts` file
 * reaches V's lists after `notes:publish -- --target=...`, while the notes pages themselves show
 * the edit at once (chapterSource.ts reads the `.ts` source in development).
 */
import { readAllPages } from "@/lib/supabase/readAllPages";
import { notesAnonClient } from "./contentDb";
import { parseChapterMeta, type ChapterMeta } from "./chapterMeta";

export type MetaRow = { key: string; metaText: string };

const TTL_MS = 10 * 60 * 1000;

export function createChapterMetaLoader(
  read: () => Promise<MetaRow[]>,
  opts: { ttlMs: number; now: () => number } = { ttlMs: TTL_MS, now: Date.now },
): () => Promise<ReadonlyMap<string, ChapterMeta>> {
  let kept: { at: number; metas: ReadonlyMap<string, ChapterMeta> } | null = null;
  let running: Promise<ReadonlyMap<string, ChapterMeta>> | null = null;

  const refresh = () =>
    (running ??= (async () => {
      try {
        const metas = new Map<string, ChapterMeta>();
        for (const r of await read()) {
          try {
            metas.set(r.key, parseChapterMeta(r.metaText, r.key));
          } catch (e) {
            console.error(`notes summaries: ${e instanceof Error ? e.message : String(e)}; left out`);
          }
        }
        kept = { at: opts.now(), metas };
        return metas;
      } catch (e) {
        if (!kept) throw e;
        console.error(`notes summaries: refresh failed (${e instanceof Error ? e.message : String(e)}); serving the copy from ${new Date(kept.at).toISOString()}`);
        return kept.metas;
      } finally {
        running = null;
      }
    })());

  return () => (kept && opts.now() - kept.at <= opts.ttlMs ? Promise.resolve(kept.metas) : refresh());
}

/** Every published summary, from the database (anon client: all notes are public). Throws on a failed read. */
export async function readChapterMetaRows(): Promise<MetaRow[]> {
  const db = notesAnonClient();
  const rows = await readAllPages<{ subject_route: string; chapter_slug: string; meta: unknown }>((from, to) =>
    db
      .from("notes_chapters")
      .select("subject_route, chapter_slug, meta")
      .not("meta", "is", null)
      .order("subject_route")
      .order("chapter_slug")
      .range(from, to),
  );
  // `meta` is `json`: PostgREST hands back the stored text parsed; re-serialized it is the published text.
  return rows.map((r) => ({ key: `${r.subject_route}/${r.chapter_slug}`, metaText: JSON.stringify(r.meta) }));
}

/** The server's summaries loader. */
export const loadChapterMetas = createChapterMetaLoader(readChapterMetaRows);
