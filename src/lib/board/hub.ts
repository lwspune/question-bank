/**
 * The /board/<exam> hub: chapters under subject tabs (book order), and the
 * Continue card's target, the chapter of the last board question a signed-in
 * student answered. Pure; spec tests/board-hub.test.ts.
 *
 * The reader has no per-section anchors, so Continue opens the chapter and
 * names the book section ("Exercise 8.2") rather than linking into it.
 */
import { slugify } from "@/lib/slug";

/** Chapters shown per subject tab before "Show all". */
export const HUB_BOARD_CHAPTERS = 6;

export type BoardHubChapterRef = { href: string; name: string; subjectName: string };

export type BoardContinue = {
  href: string;
  chapterName: string;
  subjectName: string;
  sectionLabel: string | null;
};

/**
 * Where to send a returning student. Null when they have answered no board
 * question, or when it belongs to a chapter this hub does not list (another
 * exam's board, or a chapter not yet in book structure).
 */
export function boardContinueTarget(
  last: { chapterId: string; sectionLabel: string | null } | null,
  chapters: Readonly<Record<string, BoardHubChapterRef>>
): BoardContinue | null {
  if (!last) return null;
  const c = chapters[last.chapterId];
  if (!c) return null;
  return { href: c.href, chapterName: c.name, subjectName: c.subjectName, sectionLabel: last.sectionLabel };
}

/**
 * One order of subjects on every class page (owner, 2026-12-30): the sciences
 * with Maths, then social science, languages last, anything else before them.
 * No class has both Science and Physics, so one list serves Class 9 to 12.
 * It was the order the database read the questions in: HSC 12 had Physics
 * fifth, off a phone's screen, and SSC 10 opened on Hindi.
 */
const SUBJECT_ORDER = [
  "Physics",
  "Chemistry",
  "Science",
  "Science and Technology",
  "Science and Technology I",
  "Science and Technology II",
  "Mathematics",
  "Algebra",
  "Geometry",
  "Biology",
  "Botany",
  "Zoology",
  "Social Science",
  "History",
  "Political Science",
  "Geography",
];
const LANGUAGE = /^(English|Hindi|Marathi|Sanskrit)\b/;

function subjectRank(name: string): number {
  if (LANGUAGE.test(name)) return SUBJECT_ORDER.length + 1;
  const i = SUBJECT_ORDER.indexOf(name);
  return i < 0 ? SUBJECT_ORDER.length : i;
}

export function orderBoardSubjects<T extends { subjectName: string }>(subjects: readonly T[]): T[] {
  return [...subjects].sort(
    (a, b) => subjectRank(a.subjectName) - subjectRank(b.subjectName) || a.subjectName.localeCompare(b.subjectName)
  );
}

/** The chapter after this one in the class page's list; null for the last, or one the list does not have. */
export function nextBoardChapter<T extends { chapterSlug: string }>(chapters: readonly T[], chapterSlug: string): T | null {
  const i = chapters.findIndex((c) => c.chapterSlug === chapterSlug);
  return i < 0 ? null : (chapters[i + 1] ?? null);
}

export type PapersOnlySubject = {
  subjectName: string;
  subjectRoute: string;
  papers: { href: string; count: number };
};

/**
 * Subjects of one exam that have published past papers but no textbook
 * chapters on this hub (HSC English, Hindi, Marathi, Computer Science; SSC
 * Class 10 English and Marathi First Language). Each gets a tab holding only
 * its papers link, A to Z after the textbook subjects; without one the hub
 * never mentioned those papers. The link slug matches the subject's
 * /question-papers page.
 */
export function papersOnlySubjects(
  papers: readonly { examName: string; subjectName: string }[],
  examName: string,
  examSlug: string,
  withChapters: readonly string[]
): PapersOnlySubject[] {
  const taken = new Set(withChapters);
  const counts = new Map<string, number>();
  for (const p of papers) {
    if (p.examName !== examName || taken.has(p.subjectName)) continue;
    counts.set(p.subjectName, (counts.get(p.subjectName) ?? 0) + 1);
  }
  return [...counts]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([subjectName, count]) => ({
      subjectName,
      subjectRoute: slugify(subjectName),
      papers: { href: `/question-papers/${examSlug}/${slugify(subjectName)}`, count },
    }));
}
