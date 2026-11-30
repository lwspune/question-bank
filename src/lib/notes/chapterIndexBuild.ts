/**
 * Builds the notes chapter index and the chapter outline from the registry: used by
 * scripts/notes/gen-chapter-loaders.ts and the drift tests only. Kept apart from chapterIndex.ts
 * and chapterOutline.ts so the runtime readers never import the registry (TECH_DEBT_SPEC.md 2.2
 * part 2; CLOUDFLARE_MOVE_SPEC.md Phase 2).
 */
import type { NotesChapterRegistration } from "./chapters";
import type { NotesChapterMeta } from "./chapterIndex";
import type { ChapterOutline } from "./chapterOutline";
import { formulaPageCounts } from "@/lib/formula/chapterPages";
import { chapterCardBlurb } from "./cardBlurb";

export function buildNotesChapterIndex(chapters: readonly NotesChapterRegistration[]): NotesChapterMeta[] {
  return chapters.map((c) => {
    // Every field but the content, in the registry's own order; absent optionals stay absent.
    const { chapter, notes, ...rest } = c;
    void notes;
    return { ...rest, slugs: [...c.slugs], chapterName: chapter.chapterName, formulaCounts: formulaPageCounts(c) };
  });
}

/** Each chapter's names and structure, keyed "<subjectRoute>/<chapterSlug>": no teaching text. */
export function buildNotesChapterOutline(chapters: readonly NotesChapterRegistration[]): Record<string, ChapterOutline> {
  const out: Record<string, ChapterOutline> = {};
  for (const c of chapters) {
    out[`${c.subjectRoute}/${c.chapterSlug}`] = {
      chapter: { title: c.chapter.title, blurb: chapterCardBlurb(c.chapter), subtopicOrder: [...c.chapter.subtopicOrder] },
      notes: Object.fromEntries(
        Object.entries(c.notes).map(([slug, n]) => [
          slug,
          { title: n.title, subtopicName: n.subtopicName, concepts: n.concepts.map((k) => ({ slug: k.slug, name: k.name })) },
        ]),
      ),
    };
  }
  return out;
}
