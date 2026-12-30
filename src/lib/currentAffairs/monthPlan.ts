/**
 * Which months to read first for an exam (2026-12-30).
 *
 * Measured on the 154 current affairs questions of MPSC's ten Prelims papers of 2023 to 2026 (128
 * with a datable event): 1% of events fell in the two months before the exam, 77% three to eighteen
 * months before, 10% nineteen to twenty-four, 10% earlier. The two papers held closest to their
 * plan (January 2026) mostly asked news five to eight months old, so months 3 to 7 come first.
 */
export const FIRST_GAP = { min: 3, max: 7 } as const;
export const LAST_USEFUL_GAP = 18;

/** Months from a news month to an exam day: October 2026 to January 2027 is 3. */
export function gapInMonths(month: string, examDate: string): number {
  const n = (s: string) => Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7));
  return n(examDate) - n(month);
}

export type ReadingPlan = { first: string[]; then: string[]; older: string[] };

export function readingPlan(months: readonly string[], examDate: string | null): ReadingPlan {
  const newest = [...months].sort().reverse();
  if (!examDate) return { first: newest.slice(0, 5), then: newest.slice(5), older: [] };
  const plan: ReadingPlan = { first: [], then: [], older: [] };
  for (const m of newest) {
    const gap = gapInMonths(m, examDate);
    if (gap < 0) continue;
    if (gap >= FIRST_GAP.min && gap <= FIRST_GAP.max) plan.first.push(m);
    else if (gap <= LAST_USEFUL_GAP) plan.then.push(m);
    else plan.older.push(m);
  }
  return plan;
}
