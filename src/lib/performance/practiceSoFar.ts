/**
 * "Your practice so far" (2026-12-30): what Progress shows a student with no
 * marked paper to report on. Half the students who opened the page in two
 * weeks had none (225 of 461), and 88 of those had practised 20+ questions.
 *
 * It reads the lanes withPractice builds, the Map's own numbers, so the two
 * tabs cannot disagree. It is never a projected score and never mixes into a
 * paper's report: PerformanceBody stays the report on papers alone.
 *
 * Pure. Spec: tests/performance-practice-so-far.test.ts.
 */
import { MIN_JUDGED_FOR_CLAIM } from "./compute";

/** Answers in the exam before the card shows: a share of fewer is noise. */
export const PRACTICE_SO_FAR_MIN = 20;

type PracticeLane = { exam: string; subject: string; judged: number; chapters: readonly { correct: number }[] };

export type PracticeSoFar = {
  /** The exam's database name, as the Map's links take it. */
  exam: string;
  /** Questions answered, each by its latest answer. */
  judged: number;
  /** Of those, right: 0-100. */
  pct: number;
  /** Lowest share right first; a subject with too few answers to call has no row. */
  rows: { subject: string; judged: number; pct: number }[];
};

const pctOf = (right: number, judged: number) => Math.round((right / judged) * 100);

/**
 * `focusExam` is the header's chosen exam and is never swapped for another.
 * With none, the exam last practised, or the most practised one when that has
 * too few answers.
 */
export function practiceSoFar(
  lanes: readonly PracticeLane[],
  focusExam: string | null,
  latestExam: string | null = null
): PracticeSoFar | null {
  const total = new Map<string, number>();
  for (const l of lanes) total.set(l.exam, (total.get(l.exam) ?? 0) + l.judged);
  const enough = (e: string | null): e is string => e !== null && (total.get(e) ?? 0) >= PRACTICE_SO_FAR_MIN;

  const busiest = [...total.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const exam = focusExam ?? (enough(latestExam) ? latestExam : busiest);
  if (!enough(exam)) return null;

  const subjects = lanes
    .filter((l) => l.exam === exam)
    .map((l) => ({ subject: l.subject, judged: l.judged, right: l.chapters.reduce((n, c) => n + c.correct, 0) }));
  const judged = subjects.reduce((n, s) => n + s.judged, 0);
  return {
    exam,
    judged,
    pct: pctOf(subjects.reduce((n, s) => n + s.right, 0), judged),
    rows: subjects
      .filter((s) => s.judged >= MIN_JUDGED_FOR_CLAIM)
      .map(({ subject, judged: j, right }) => ({ subject, judged: j, pct: pctOf(right, j) }))
      .sort((a, b) => a.pct - b.pct || b.judged - a.judged || a.subject.localeCompare(b.subject)),
  };
}
