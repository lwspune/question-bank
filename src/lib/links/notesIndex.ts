/**
 * Chapter-level notes lookups — used by `getQuestionResources` (per-question
 * backlink chip on the bank) and the `/guide/nda-maths` CHAPTER_TABLE (notes
 * chip per chapter).
 *
 * Derives from `NOTES_CHAPTERS` — the single source of truth for shipped
 * chapters. Adding a new chapter to that registry automatically updates
 * every lookup here. Read through the notes outline (lib/notes/chapterOutline.ts,
 * 2026-11-30): this needs names only, and the registry imports every chapter's text.
 *
 * SCOPED BY (exam, subject) SINCE 2026-08-21, and that is load-bearing rather
 * than tidiness. Chapter NAMES legitimately repeat across exams — NDA Maths
 * and MHT-CET Maths both ship notes for "Vectors", "Differentiation",
 * "Indefinite Integration", "Differential Equations" and "Binomial
 * Distribution" (5 collisions, measured). The previous index was keyed on the
 * bare chapter name with a first-wins guard, which silently handed every one
 * of those to NDA. That was survivable only because the single consumer
 * (`resolveNotes`) was itself gated to NDA + Mathematics; the moment a second
 * exam earns its own cross-links the bare name stops identifying a chapter.
 */

import { NOTES_OUTLINE_CHAPTERS } from "@/lib/notes/chapterOutline";
import type { NotesChapterRegistration } from "@/lib/notes/chapters";
import { chapterExamNames } from "@/lib/notes/alsoExams";

/**
 * Identifies WHICH exam's notes are being asked for. A chapter name alone does
 * not — see the module header.
 */
export type NotesSubjectScope = {
  /** Canonical DB exam name, e.g. "NDA", "MHT-CET". */
  examName: string;
  /** Canonical DB subject name, e.g. "Mathematics", "Maths". */
  subjectName: string;
};

type ChapterNotesEntry = {
  chapterSlug: string;
  subjectRoute: string;
  chipLabel: string;
};

const chapterKey = (scope: NotesSubjectScope, chapterName: string): string =>
  `${scope.examName}::${scope.subjectName}::${chapterName}`;

type IndexableChapter = NotesSubjectScope & {
  alsoExams?: readonly string[];
  subjectRoute: string;
  chapterSlug: string;
  chipLabel: string;
  chapter: { chapterName: string };
};

/**
 * Key every chapter under each exam it serves (its registered exam and its `alsoExams`, lib/notes/
 * alsoExams.ts), so a CTET Paper II question finds the notes registered under Paper I. Pure.
 *
 * `collisions`: registrations that collide on the FULL (exam, subject, chapter) key. With the key
 * fully qualified a collision is no longer an expected cross-exam repeat. It is an authoring
 * mistake (two registrations claiming one chapter), so it is collected for `notes:lint` rather than
 * silently resolved.
 */
export function indexChapterNotes(chapters: readonly IndexableChapter[]): {
  byChapter: Map<string, ChapterNotesEntry>;
  collisions: string[];
} {
  const byChapter = new Map<string, ChapterNotesEntry>();
  const collisions: string[] = [];
  for (const c of chapters) {
    for (const examName of chapterExamNames(c)) {
      const k = chapterKey({ examName, subjectName: c.subjectName }, c.chapter.chapterName);
      if (byChapter.has(k)) {
        collisions.push(k);
        continue; // first wins, but the duplicate is reported
      }
      byChapter.set(k, { chapterSlug: c.chapterSlug, subjectRoute: c.subjectRoute, chipLabel: c.chipLabel });
    }
  }
  return { byChapter, collisions };
}

const { byChapter: BY_CHAPTER, collisions: COLLISIONS } = indexChapterNotes(NOTES_OUTLINE_CHAPTERS);

export function hasChapterNotes(
  scope: NotesSubjectScope,
  chapterName: string
): boolean {
  return BY_CHAPTER.has(chapterKey(scope, chapterName));
}

export function getNotesChapterHref(
  scope: NotesSubjectScope,
  chapterName: string
): string | null {
  const entry = BY_CHAPTER.get(chapterKey(scope, chapterName));
  if (!entry) return null;
  return `/notes/${entry.subjectRoute}/${entry.chapterSlug}`;
}

export function getNotesChapterLabel(
  scope: NotesSubjectScope,
  chapterName: string
): string | null {
  return BY_CHAPTER.get(chapterKey(scope, chapterName))?.chipLabel ?? null;
}

/** Internal — exposed so `questionResources` can derive subtopic-deep URLs. */
export function getNotesChapterEntry(
  scope: NotesSubjectScope,
  chapterName: string
): ChapterNotesEntry | null {
  return BY_CHAPTER.get(chapterKey(scope, chapterName)) ?? null;
}

/** Duplicate (exam, subject, chapter) registrations. Empty is the healthy state. */
export function findChapterRegistrationCollisions(): readonly string[] {
  return COLLISIONS;
}

export type { NotesChapterRegistration };
