/**
 * What the Progress tab shows of a lane's projection (2026-12-08, the four-tab
 * cleanup). Pure. Spec: tests/progress-missing-marks.test.ts.
 *
 * The projection keeps every chapter of the paper, an untested one at 0 marks
 * with its whole weight as gap (compute.ts says why: for ranking, an untested
 * chapter worth 150 marks is the largest gap there is). Progress is "how my
 * papers went", so its list and its hero name tested chapters only; the
 * untested ones are counted and handed to the Map, whose "Not started" ranks
 * them by the same paper weights.
 */
import type { Projection, ProjectionRow } from "./compute";

export function testedView(p: Projection): { projection: Projection; untested: number } {
  return {
    projection: {
      ...p,
      rows: p.rows.filter((r) => r.tested),
      subtopicRows: p.subtopicRows.filter((r) => r.tested),
    },
    untested: p.rows.filter((r) => !r.tested).length,
  };
}

/** The hero's "could add N marks in X": the biggest gain among tested
 *  chapters, when it rounds to at least a whole mark. */
export function heroGap(p: Projection): ProjectionRow | null {
  const top = p.rows.find((r) => r.tested);
  return top && Math.round(top.gap) >= 1 ? top : null;
}

export function marksPhrase(n: number): string {
  const m = Math.round(n);
  return `${m} ${m === 1 ? "mark" : "marks"}`;
}

/**
 * The share of the paper's marks the projection rests on: the tested
 * chapters' marks out of the ceiling. An untested chapter projects 0, so on a
 * low share the total is mostly zeros, not a measure of the student.
 * Measured 2026-12-08 over 129 students who saw a projection in 30 days: 2 in
 * 3 were under a quarter, 1 in 3 saw a total of 0.
 */
export function projectionCoverage(p: Projection): number {
  if (p.ceiling <= 0) return 0;
  return p.rows.reduce((n, r) => n + (r.tested ? r.marksAtStake : 0), 0) / p.ceiling;
}

/** Below this share the hero shows answers right instead (owner, 2026-12-08). */
export const PROJECTION_MIN_COVERAGE = 0.25;

/**
 * Whether the projected score is worth showing. The same rule decides when the
 * projected-score trial is offered and when its lock card shows
 * (app/performance/page.tsx), so no trial day is spent on a "0 of 20".
 */
export function projectionReady(p: Projection | null | undefined): boolean {
  return !!p && projectionCoverage(p) >= PROJECTION_MIN_COVERAGE;
}
