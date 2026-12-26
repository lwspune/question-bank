/**
 * The notes pages' sitemap dates: when each chapter's content last changed, from
 * `notes_chapters.content_changed_at` (migration 0380, ARCHITECTURE_SPEC.md 1.6), set by
 * `npm run notes:publish`. Until 2026-12-26 these were git dates in contentDates.generated.ts, so
 * nearly every notes edit rewrote that file of code.
 *
 * Read once per sitemap build. A failed read returns null and is logged; the sitemap then lists the
 * notes pages with NO lastmod rather than the build date, because an omitted date claims nothing
 * and a build date claims every page just changed (src/lib/seo/lastmod.ts says why that matters).
 */
import type { MetadataRoute } from "next";
import type { ContentDateMap } from "@/lib/seo/lastmod";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { notesAnonClient } from "./contentDb";

export type ChangedAtRow = { subject_route: string; chapter_slug: string; content_changed_at: string | null };

/** `/notes/<subject>/<chapter>` -> ISO date; chapters with no date are left out, so their pages inherit. */
export function notesDatesFromRows(rows: readonly ChangedAtRow[]): ContentDateMap {
  const out: Record<string, string> = {};
  for (const r of rows) if (r.content_changed_at) out[`/notes/${r.subject_route}/${r.chapter_slug}`] = r.content_changed_at;
  return out;
}

export async function readNotesContentDatesWith(read: () => Promise<ChangedAtRow[]>): Promise<ContentDateMap | null> {
  try {
    return notesDatesFromRows(await read());
  } catch (e) {
    console.error(`notes sitemap dates: ${e instanceof Error ? e.message : String(e)}; the notes pages get no lastmod this time`);
    return null;
  }
}

async function readRows(): Promise<ChangedAtRow[]> {
  const db = notesAnonClient();
  return readAllPages<ChangedAtRow>((from, to) =>
    db.from("notes_chapters").select("subject_route, chapter_slug, content_changed_at").order("subject_route").order("chapter_slug").range(from, to),
  );
}

/** Every notes chapter's date, or null when the database cannot be read. */
export function readNotesContentDates(): Promise<ContentDateMap | null> {
  return readNotesContentDatesWith(readRows);
}

/** Sitemap entries with their date removed. */
export function withoutLastModified(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entries.map(({ lastModified, ...rest }) => {
    void lastModified;
    return rest;
  });
}
