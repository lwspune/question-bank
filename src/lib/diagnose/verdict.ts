/**
 * What a "Find what's missing" run tells the student. It claims a gap only on strong evidence
 * (owner, 2026-12-12: 2+ consistent misses, on the skill or down a chain), so runs end "missing" on clear patterns,
 * "basics ok" when every short question was right, and "unsure" otherwise.
 */
import type { SkillId } from "./graph";
import { missingOf } from "./belief";
import { beliefsFor, candidates, cleanMisses, deepest, isConfirmed, type Session, type SkillContext } from "./session";

export type Verdict =
  /** The most basic skill the student is missing, how far below the missed question it sits,
   *  their clean misses on it, and the misconceptions their wrong picks there carry. */
  | { kind: "missing"; skill: SkillId; depth: number; misses: number; misconceptions: string[] }
  /** 2+ short questions, all right: the miss was likely a slip or the question's own twist. */
  | { kind: "basics-ok" }
  /** Not enough to say. `suspect` is named only above even odds. */
  | { kind: "unsure"; suspect: SkillId | null };

export function verdictFor(s: Session, ctx: SkillContext): Verdict {
  const depth = candidates(s, ctx);
  const beliefs = beliefsFor(s, ctx);
  const confirmed = [...depth.keys()].filter((k) => isConfirmed(s, beliefs, k, ctx));
  if (confirmed.length) {
    const skill = deepest(confirmed, beliefs, depth);
    const misconceptions = [
      ...new Set(s.probes.filter((p) => p.skill === skill && !p.correct && p.misconception).map((p) => p.misconception!)),
    ];
    return { kind: "missing", skill, depth: depth.get(skill)!, misses: cleanMisses(s, skill), misconceptions };
  }
  if (s.probes.length >= 2 && s.probes.every((p) => p.correct)) return { kind: "basics-ok" };
  let suspect: SkillId | null = null;
  for (const k of depth.keys()) {
    if (missingOf(beliefs, k) > 0.5 && (suspect === null || missingOf(beliefs, k) > missingOf(beliefs, suspect))) suspect = k;
  }
  return { kind: "unsure", suspect };
}
