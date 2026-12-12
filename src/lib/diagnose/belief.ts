/**
 * The constants and answer shape shared by the diagnosis engine.
 *
 * How an answer relates to skills is DINA (Junker & Sijtsma, 2001), the simplest cognitive
 * diagnosis model: a question is answered right when the student has EVERY skill it needs
 * (unless they slip, SLIP), and otherwise only by guessing (1 / number of options). The
 * inference over the prerequisite graph is network.ts. For an isolated skill with a 0.3 prior,
 * one miss on a 4-option question gives ~0.76, a second ~0.96, one right answer ~0.11
 * (tests/diagnose-network.test.ts pins these).
 */
import type { SkillId } from "./graph";

/** The chance a student who has the skill still gets its question wrong. */
export const SLIP = 0.1;
/** Before any evidence: most students who reach an entrance exam have most basics. */
export const PRIOR_MISSING = 0.3;
/** At or above this (with 2+ clean misses) a skill counts as missing. */
export const CONFIRMED = 0.9;
/**
 * The bar for a skill with ONE miss of its own whose dependent in the run is confirmed (the
 * chain route, session.ts isConfirmed). Lower than CONFIRMED because two levels down a chain
 * of single misses tops out just under 0.9 (~0.897 at the network's parameters): the network
 * cannot tell "missing" from "the skill above it was missing on its own" as sharply there.
 */
export const CHAIN_CONFIRMED = 0.85;
/** At or below this a skill counts as fine. */
export const CLEARED = 0.15;

/** One answered question: the skills it needs, whether it was right, how many options it had. */
export type Evidence = { skills: readonly SkillId[]; correct: boolean; options: number };

export function missingOf(beliefs: ReadonlyMap<SkillId, number>, s: SkillId): number {
  return beliefs.get(s) ?? PRIOR_MISSING;
}
