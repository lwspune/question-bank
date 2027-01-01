/**
 * "Teach me this now" under V's answer (0406): offered when the question's idea
 * is weak. An idea never tried is not offered (asking about one question says
 * nothing about it), nor one they got right last time.
 *
 * Pure. Spec: tests/plus-brief.test.ts.
 */
import type { IdeaReading } from "./ideas";

type Standing = Pick<IdeaReading, "state" | "lastRight">;
const WEAK = ["missing", "guessed", "shaky", "fading"] as const;
const rank = (r: Standing) => (WEAK as readonly string[]).indexOf(r.state);

export const TEACH_LABEL = "Teach me this now";

export const offerTeach = (r: Standing): boolean => rank(r) >= 0 && !(r.state === "shaky" && r.lastRight);

export function weakestFirst<T>(rows: readonly T[], reading: (row: T) => Standing): T[] {
  return rows.filter((r) => offerTeach(reading(r))).sort((a, b) => rank(reading(a)) - rank(reading(b)));
}
