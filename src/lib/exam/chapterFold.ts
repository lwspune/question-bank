/**
 * How many of a subject's chapters /exams/<slug> shows on a phone before
 * "Show all" (UI audit wave 2, 2026-12-23). It folds only when that hides at
 * least three rows, so a tap never reveals just one or two. Spec:
 * tests/exam-chapter-fold.test.ts.
 */
const FOLD_ABOVE = 8;
const SHOWN = 6;

export function phoneShownChapters(total: number): number {
  return total > FOLD_ABOVE ? SHOWN : total;
}
