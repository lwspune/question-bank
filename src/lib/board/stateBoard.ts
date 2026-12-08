/**
 * State boards on /board (2026-12-07): a board with no textbook rows of its own.
 *
 * A board that follows NCERT (registry `stateBoard.textbook`, e.g. "cbse-12")
 * borrows that textbook board's chapters BY NAME: its hub lists every NCERT
 * chapter in book order with this board's past questions beside it, and its
 * chapter page shows the NCERT chapter with this board's questions instead of
 * CBSE's. Chapters the board asks that the current NCERT book does not have
 * (Bihar still sets the 2023-dropped ones) are listed apart, past questions
 * only. A board with its own books (`textbook: null`, Tamil Nadu, Telangana) has
 * past questions only. A subject in `ownBooks` (Karnataka SSLC's Social
 * Science) is taught from the board's own book even on an NCERT board, so it
 * borrows nothing either.
 *
 * WHY BY NAME: the state lanes file questions under the NCERT chapter names
 * (50 of 51-53 chapters on each NCERT board matched on 2026-12-07), and both
 * exams already slug their URLs from those names, so the page URL is the join.
 *
 * Pure; spec tests/board-state.test.ts.
 */
import type { ExamEntry } from "@/lib/exam/examContext";
import { MIN_QUESTIONS_FOR_LANDING } from "@/lib/questions/landingMin";

/** One exam's chapters on /board, as listBoardChapters returns them. */
export type BoardSubjectChapters = {
  subjectId: string;
  subjectName: string;
  subjectRoute: string;
  chapters: { name: string; chapterSlug: string; subjectRoute: string; count: number; chapterId: string }[];
};

export type StateHubChapter = {
  name: string;
  chapterSlug: string;
  subjectRoute: string;
  /** Questions in the NCERT chapter, or null when the book does not have it. */
  textbookCount: number | null;
  /** This board's PUBLIC past questions on the chapter (0 = none yet). */
  pyqCount: number;
  /** The state exam's chapter id, when the board files questions under it. */
  stateChapterId: string | null;
  /** The textbook exam's chapter id, when the book has the chapter. */
  textbookChapterId: string | null;
};

export type StateHubSubject = {
  subjectName: string;
  subjectRoute: string;
  /** Chapters of the NCERT book, in book order. Empty for an own-books board. */
  ncert: StateHubChapter[];
  /** The board's chapters the book does not have: past questions only. */
  other: StateHubChapter[];
};

/** Subjects in the order a PCMB student reads them; the rest after, by name. */
const SUBJECT_ORDER = ["Physics", "Chemistry", "Mathematics", "Biology", "Botany", "Zoology", "Science", "Social Science"];

function subjectRank(name: string): number {
  const i = SUBJECT_ORDER.indexOf(name);
  return i < 0 ? SUBJECT_ORDER.length : i;
}

/** Does this state board borrow the NCERT book for `subjectName`? */
export function borrowsSubject(entry: Pick<ExamEntry, "stateBoard">, subjectName: string): boolean {
  const sb = entry.stateBoard;
  return !!sb?.textbook && !(sb.ownBooks ?? []).includes(subjectName);
}

/**
 * The state board's hub: its past-question chapters joined to the textbook's
 * chapters by (subject, chapter) slug. `textbook` null = own books; a subject
 * in `ownBooks` takes nothing from the textbook.
 */
export function mergeStateBoardHub(
  pyqSubjects: readonly BoardSubjectChapters[],
  textbook: readonly BoardSubjectChapters[] | null,
  ownBooks: readonly string[] = []
): StateHubSubject[] {
  const out = new Map<string, StateHubSubject>();
  const pyqByKey = new Map<string, { count: number; chapterId: string }>();
  for (const s of pyqSubjects) {
    for (const c of s.chapters) pyqByKey.set(`${s.subjectRoute}/${c.chapterSlug}`, { count: c.count, chapterId: c.chapterId });
  }

  const textbookKeys = new Set<string>();
  for (const s of textbook ?? []) {
    if (ownBooks.includes(s.subjectName)) continue;
    const subj = { subjectName: s.subjectName, subjectRoute: s.subjectRoute, ncert: [] as StateHubChapter[], other: [] as StateHubChapter[] };
    out.set(s.subjectRoute, subj);
    for (const c of s.chapters) {
      const key = `${s.subjectRoute}/${c.chapterSlug}`;
      textbookKeys.add(key);
      const pyq = pyqByKey.get(key);
      subj.ncert.push({
        name: c.name,
        chapterSlug: c.chapterSlug,
        subjectRoute: s.subjectRoute,
        textbookCount: c.count,
        pyqCount: pyq?.count ?? 0,
        stateChapterId: pyq?.chapterId ?? null,
        textbookChapterId: c.chapterId,
      });
    }
  }

  for (const s of pyqSubjects) {
    let subj = out.get(s.subjectRoute);
    if (!subj) {
      subj = { subjectName: s.subjectName, subjectRoute: s.subjectRoute, ncert: [], other: [] };
      out.set(s.subjectRoute, subj);
    }
    for (const c of s.chapters) {
      if (textbookKeys.has(`${s.subjectRoute}/${c.chapterSlug}`)) continue;
      subj.other.push({
        name: c.name,
        chapterSlug: c.chapterSlug,
        subjectRoute: s.subjectRoute,
        textbookCount: null,
        pyqCount: c.count,
        stateChapterId: c.chapterId,
        textbookChapterId: null,
      });
    }
  }

  return [...out.values()]
    .filter((s) => s.ncert.length + s.other.length > 0)
    .sort((a, b) => subjectRank(a.subjectName) - subjectRank(b.subjectName) || a.subjectName.localeCompare(b.subjectName));
}

/** "Kerala" from "Kerala Board", "UP" from "UP Board": the label inside counts. */
export function boardShortName(entry: Pick<ExamEntry, "board" | "displayName">): string {
  return entry.board ? entry.board.replace(/\s+Board$/, "") : entry.displayName;
}

/** The hub's line under a chapter: what its page holds. */
export function stateChapterDetail(c: Pick<StateHubChapter, "textbookCount" | "pyqCount">, boardShort: string): string {
  const pyq = `${c.pyqCount} ${boardShort} past question${c.pyqCount === 1 ? "" : "s"}`;
  if (c.textbookCount === null) return pyq;
  const book = `${c.textbookCount} NCERT question${c.textbookCount === 1 ? "" : "s"}`;
  return c.pyqCount > 0 ? `${book} · ${pyq}` : book;
}

/**
 * Canonical + index for a state board's chapter page. An NCERT chapter's
 * textbook half is the textbook board's page word for word, so it names that
 * page as the original (one copy ranks; this one serves the board's students).
 * A past-questions-only page is its own original, indexed at the size a
 * /questions landing page needs, so a 4-question page never reads as thin.
 */
export function stateChapterSeo(p: {
  examSlug: string;
  textbookSlug: string | null;
  hasTextbook: boolean;
  pyqCount: number;
  subjectRoute: string;
  chapterSlug: string;
}): { canonical: string; index: boolean } {
  const tail = `${p.subjectRoute}/${p.chapterSlug}`;
  if (p.hasTextbook && p.textbookSlug) return { canonical: `/board/${p.textbookSlug}/${tail}`, index: true };
  return { canonical: `/board/${p.examSlug}/${tail}`, index: p.pyqCount >= MIN_QUESTIONS_FOR_LANDING };
}

/** The state board's chapter pages the sitemap lists: only those that are their own original and indexed. */
export function stateBoardSitemapChapters(hub: readonly StateHubSubject[]): StateHubChapter[] {
  return hub.flatMap((s) => s.other).filter((c) => c.pyqCount >= MIN_QUESTIONS_FOR_LANDING);
}
