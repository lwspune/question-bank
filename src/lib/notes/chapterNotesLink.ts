/**
 * A chapter page's link to its notes (2026-12-14), for the /questions and /board
 * chapter pages.
 *
 * The exam's own notes chapter first. Else, for a board that follows another
 * board's textbook (registry `stateBoard.textbook`: UP, Bihar, MP, Karnataka,
 * Kerala, Rajasthan and ISC Class 12 follow the NCERT books as "cbse-12"), the
 * textbook board's notes for the same chapter. A subject the board teaches from
 * its own book (`ownBooks`) borrows nothing.
 *
 * Matched by EXACT subject + chapter name, never fuzzily: a chapter the textbook
 * board has no notes for (an old-syllabus chapter, a subject with no notes) gets no
 * link rather than a near miss. The state lanes file questions under the NCERT
 * chapter names, so exact names cover 94-100% of their PCM rows (measured
 * 2026-12-14).
 *
 * Why a chapter link and not concept tags on the board's rows: notes drills and
 * checkpoints read concept tags by subtopic slug alone, so tagging a UP question
 * into a CBSE notes concept would put UP questions inside the CBSE notes.
 *
 * Pure. Reads the generated chapter index (no notes content) and the registry.
 * Spec: tests/chapter-notes-link.test.ts. What V says about it: chapterNotesFact.ts.
 */
import { examAltLang, examDefaultLang, getExamBySlug, type ExamEntry } from "@/lib/exam/examContext";
import { borrowsSubject } from "@/lib/board/stateBoard";
import { defaultLangFor } from "@/lib/i18n/bilingual";
import { notesChapterHrefFor } from "./chapterIndex";

export type ChapterNotesLink = {
  href: string;
  /** The textbook board whose notes these are ("CBSE Class 12"), or null for the exam's own. */
  borrowedFrom: string | null;
  /** The page opens in a language other than English, and the notes are English only. */
  englishMark: boolean;
};

export function chapterNotesLink(
  exam: ExamEntry | null | undefined,
  subjectName: string,
  chapterName: string
): ChapterNotesLink | null {
  if (!exam) return null;
  // An English-only exam has no second language, and defaultLangFor would call it "both".
  const alt = examAltLang(exam);
  const englishMark = alt !== null && defaultLangFor(alt, examDefaultLang(exam)) !== "en";

  const own = notesChapterHrefFor(exam.examName, subjectName, chapterName);
  if (own) return { href: own, borrowedFrom: null, englishMark };

  if (!borrowsSubject(exam, subjectName)) return null;
  const textbook = getExamBySlug(exam.stateBoard?.textbook ?? null);
  if (!textbook) return null;
  const href = notesChapterHrefFor(textbook.examName, subjectName, chapterName);
  return href ? { href, borrowedFrom: textbook.displayName, englishMark } : null;
}

export type ChapterNotesCopy = {
  /** The "More for this chapter" chip on /questions, desktop and phone. */
  chipFull: string;
  chipShort: string;
  /** The /board chapter page button. */
  button: string;
  /** A small line under the /board button, for borrowed notes only. */
  note: string | null;
};

export function chapterNotesCopy(link: ChapterNotesLink): ChapterNotesCopy {
  const english = link.englishMark ? " (English)" : "";
  if (!link.borrowedFrom) {
    // A board's own notes are English even where its pages open in Hindi (UP Board, 2026-12-18).
    return {
      chipFull: `Notes for this chapter${english}`,
      chipShort: `Notes${english}`,
      button: "Read the notes for this chapter",
      note: link.englishMark ? "The notes are in English." : null,
    };
  }
  return {
    chipFull: `${link.borrowedFrom} notes for this chapter${english}`,
    chipShort: `CBSE notes${english}`,
    button: `Read the ${link.borrowedFrom} notes for this chapter`,
    note: link.englishMark ? "Same NCERT chapter. The notes are in English." : "Same NCERT chapter.",
  };
}
