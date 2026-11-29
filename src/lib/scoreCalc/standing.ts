/**
 * "How others scored" under a calculator score (owner, 2026-11-29; pure,
 * client and server).
 *
 * The numbers come from score_check_standing (migration 0302): signed-in
 * students only, each once at their latest check, and nothing but a count
 * below STANDING_MIN. This file turns them into what the page says.
 *
 * Shares, not head counts (owner): each band as a percentage of students, and
 * "You scored more than X% of the N ...". X is rounded DOWN so it never
 * overstates, and a student who beat nobody gets the count alone, never
 * "more than 0%". The N stays in the sentence: a percentage of 50 students
 * moves a lot, and the reader should see how small the group is.
 */

/** Signed-in students needed before the comparison shows (owner, every calculator). Mirrors 0302's default. */
export const STANDING_MIN = 50;

const BANDS = 10;

export type Standing =
  | { students: number; shown: false }
  | { students: number; shown: true; below: number; bands: number[] };

const isCount = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;

export function parseStanding(raw: unknown): Standing | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!isCount(r.students)) return null;
  if (r.shown === false) return { students: r.students, shown: false };
  if (r.shown !== true || !isCount(r.below) || !Array.isArray(r.bands) || r.bands.length !== BANDS) return null;
  if (!r.bands.every(isCount)) return null;
  return { students: r.students, shown: true, below: r.below, bands: r.bands as number[] };
}

export type StandingBand = { label: string; pct: number; you: boolean };

export type StandingView =
  | { kind: "wait"; students: number; min: number }
  | { kind: "chart"; students: number; line: string; bands: StandingBand[] };

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export function standingView(s: Standing, total: number, max: number): StandingView {
  if (!s.shown) return { kind: "wait", students: s.students, min: STANDING_MIN };
  const own = Math.min(BANDS - 1, Math.max(0, Math.floor((total / max) * BANDS)));
  const bands = s.bands.map((n, i) => ({
    label: `${fmt((i * max) / BANDS)}${i === BANDS - 1 ? "+" : ""}`,
    pct: s.students > 0 ? Math.round((n / s.students) * 100) : 0,
    you: i === own,
  }));
  const pct = s.students > 0 ? Math.floor((s.below / s.students) * 100) : 0;
  const line =
    pct > 0
      ? `You scored more than ${pct}% of the ${s.students} signed-in students who checked here.`
      : `${s.students} signed-in students have checked here.`;
  return { kind: "chart", students: s.students, line, bands };
}
