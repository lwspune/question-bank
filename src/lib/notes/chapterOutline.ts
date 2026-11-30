/**
 * The notes OUTLINE: every registered chapter's names and structure, without its teaching text.
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 3.)
 *
 * WHY: src/lib/notes/chapters.ts (the registry) imports all 784 chapters' content, about 37 MB,
 * and 117 route files reached it on 2026-11-30, most of them only for a chapter's title, its
 * topics' names or its concepts' names. Those read this instead: the same fields in the same
 * shape (`c.chapter.chapterName`, `c.notes[slug].title`, `note.concepts`), about 1 MB, generated
 * from the registry by `npm run notes:chapter-loaders` and held to it by
 * tests/notes-chapter-outline.test.ts. Code that needs a chapter's TEXT loads that one chapter
 * (loadNotesChapter in chapterIndex.ts).
 */
import type { NotesChapterMeta } from "./chapterIndex";
import { NOTES_CHAPTER_INDEX } from "./chapterIndex.generated";
import { NOTES_CHAPTER_OUTLINE } from "./chapterOutline.generated";
import { inBookOrder } from "./bookOrder";

export type OutlineConcept = { slug: string; name: string };
export type OutlineSubtopic = { title: string; subtopicName: string; concepts: OutlineConcept[] };

/** What the generated file holds per chapter. `blurb` is the listing-card line (lib/notes/cardBlurb.ts). */
export type ChapterOutline = {
  chapter: { title: string; blurb: string; subtopicOrder: string[] };
  notes: Record<string, OutlineSubtopic>;
};

/** A registry entry with names in place of content: the registry's own field names. */
export type NotesChapterOutline = Omit<NotesChapterMeta, "chapterName" | "formulaCounts"> & {
  chapter: ChapterOutline["chapter"] & { chapterName: string };
  notes: Record<string, OutlineSubtopic>;
};

export const NOTES_OUTLINE_CHAPTERS: readonly NotesChapterOutline[] = NOTES_CHAPTER_INDEX.map((m) => {
  const o = NOTES_CHAPTER_OUTLINE[`${m.subjectRoute}/${m.chapterSlug}`];
  const { chapterName, formulaCounts, ...rest } = m;
  void formulaCounts;
  return { ...rest, chapter: { chapterName, ...o.chapter }, notes: o.notes };
});

const BY_KEY = new Map(NOTES_OUTLINE_CHAPTERS.map((c) => [`${c.subjectRoute}/${c.chapterSlug}`, c]));

/** One chapter's outline, or null when it is not registered. */
export function getOutlineChapter(subjectRoute: string, chapterSlug: string): NotesChapterOutline | null {
  return BY_KEY.get(`${subjectRoute}/${chapterSlug}`) ?? null;
}

/** A subject's chapters in reading order, as the registry's getNotesChaptersForSubject orders them. */
export function getOutlineChaptersForSubject(subjectRoute: string): NotesChapterOutline[] {
  return inBookOrder(NOTES_OUTLINE_CHAPTERS.filter((c) => c.subjectRoute === subjectRoute));
}
