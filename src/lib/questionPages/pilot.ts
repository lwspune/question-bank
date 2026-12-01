/**
 * Which questions get a page of their own (the pilot, QUESTION_PAGES_SPEC.md
 * section 6, owner 2026-12-01). Pure. Spec: tests/question-pages.test.ts.
 *
 * Three pools: JEE Mains, the Maharashtra HSC Class 12 board papers and one
 * year of SSC CGL (2025). Past-year questions only, never a cancelled one, and
 * only with a worked solution: a page that is a stem and a letter is the thin
 * page the November core update punished (the Learn lessons, ~40 words).
 *
 * The same rule runs in SQL for the lists (question_page_pool, migration
 * 0305, given MIN_SOLUTION_CHARS and each entry's year), so a page and the
 * links to it cannot disagree.
 */
import { getExamBySlug } from "@/lib/exam/examContext";

export type PilotEntry = {
  examSlug: string;
  /** The `exams` row's name. */
  examName: string;
  /** One year only, or null for every year. */
  year: number | null;
};

function entry(examSlug: string, year: number | null): PilotEntry {
  const exam = getExamBySlug(examSlug);
  if (!exam) throw new Error(`question pages: unknown exam ${examSlug}`);
  return { examSlug, examName: exam.examName, year };
}

export const QUESTION_PAGE_PILOT: readonly PilotEntry[] = [
  entry("jee-mains", null),
  entry("mh-hsc-12", null),
  entry("ssc-cgl", 2025),
];

/** A worked solution, roughly: the spec's measure of the pool (2026-12-01). */
export const MIN_SOLUTION_CHARS = 150;

/**
 * Bing first (owner, 2026-12-01): every engine but Google may index the pilot,
 * Google is kept out with a googlebot-only noindex until the pilot looks
 * healthy. Flip to true to let Google in.
 */
export const GOOGLE_INDEXES_QUESTION_PAGES = false;

export function pilotEntryForExam(examName: string | null | undefined): PilotEntry | null {
  return QUESTION_PAGE_PILOT.find((p) => p.examName === examName) ?? null;
}

export type PilotInput = {
  examName: string;
  questionKind?: "pyq" | "practice";
  pyqYear: number | null;
  solution: string | null;
  cancelledNote?: string | null;
};

export function isPilotQuestion(q: PilotInput): boolean {
  const pilot = pilotEntryForExam(q.examName);
  if (!pilot) return false;
  if ((q.questionKind ?? "pyq") !== "pyq") return false;
  if (q.cancelledNote) return false;
  if (pilot.year !== null && q.pyqYear !== pilot.year) return false;
  return (q.solution ?? "").length >= MIN_SOLUTION_CHARS;
}
