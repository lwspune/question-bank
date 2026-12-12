/**
 * How sure we are that a student is MISSING each skill, updated one answer at a time.
 *
 * The model is DINA (Junker & Sijtsma, 2001), the simplest cognitive diagnosis model: a
 * question is answered right when the student has EVERY skill it needs (unless they slip),
 * and otherwise only by guessing. Skills are treated as independent, and one answer updates
 * each of its skills using the current estimates of the others.
 *
 *   P(right | has s) = (1 - SLIP) * P(has all others) + guess * (1 - P(has all others))
 *   P(right | lacks s) = guess                       guess = 1 / number of options
 *
 * With a 0.3 prior, one miss on a 4-option question takes a skill to ~0.76, a second to ~0.96,
 * and one right answer to ~0.11 (tests/diagnose-engine.test.ts pins these).
 */
import type { SkillId } from "./graph";

/** The chance a student who has the skill still gets its question wrong. */
export const SLIP = 0.1;
/** Before any evidence: most students who reach an entrance exam have most basics. */
export const PRIOR_MISSING = 0.3;
/** At or above this (with 2+ clean misses) a skill counts as missing. */
export const CONFIRMED = 0.9;
/** At or below this a skill counts as fine. */
export const CLEARED = 0.15;

/** One answered question: the skills it needs, whether it was right, how many options it had. */
export type Evidence = { skills: readonly SkillId[]; correct: boolean; options: number };

export function missingOf(beliefs: ReadonlyMap<SkillId, number>, s: SkillId): number {
  return beliefs.get(s) ?? PRIOR_MISSING;
}

export function applyEvidence(beliefs: ReadonlyMap<SkillId, number>, ev: Evidence): Map<SkillId, number> {
  const next = new Map(beliefs);
  const guess = 1 / Math.max(ev.options, 1);
  for (const s of ev.skills) {
    let hasOthers = 1;
    for (const o of ev.skills) if (o !== s) hasOthers *= 1 - missingOf(beliefs, o);
    const rightIfHas = (1 - SLIP) * hasOthers + guess * (1 - hasOthers);
    const rightIfLacks = guess;
    const likeLacks = ev.correct ? rightIfLacks : 1 - rightIfLacks;
    const likeHas = ev.correct ? rightIfHas : 1 - rightIfHas;
    const p = missingOf(beliefs, s);
    next.set(s, (p * likeLacks) / (p * likeLacks + (1 - p) * likeHas));
  }
  return next;
}
