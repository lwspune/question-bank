/**
 * Graph inference: the chance each skill is MISSING, given every answer, with the prerequisite
 * graph doing part of the work (owner, 2026-12-12). This is the Knowledge Space Theory idea
 * behind ALEKS with noise added: you rarely have a skill without its basis, so a miss high in
 * the graph raises suspicion below it and a right answer high up clears what is below.
 *
 * The network, over the skills one run can ask about (each only linked to prerequisites that
 * are also in the set):
 *   - no prerequisite in the set:      missing with PRIOR_MISSING (0.3)
 *   - some prerequisite missing:       missing with 1 - LEAK (0.9)
 *   - every prerequisite known:        missing with OWN_MISSING (0.3)
 * and each answer as DINA (belief.ts): right with 1 - SLIP if every skill it needs is known,
 * else with 1/options. Skills outside the set are treated as known.
 *
 * Exact: with at most MAX_NODES skills, every known/missing combination is counted (2^n states;
 * a pilot run has under 12). No approximation to tune or to drift.
 */
import type { SkillGraph, SkillId } from "./graph";
import { PRIOR_MISSING, SLIP, type Evidence } from "./belief";

export const OWN_MISSING = 0.3;
export const LEAK = 0.1;
export const MAX_NODES = 18;

export function posteriorMissing(graph: SkillGraph, nodes: readonly SkillId[], evidence: readonly Evidence[]): Map<SkillId, number> {
  const n = nodes.length;
  if (n > MAX_NODES) throw new Error(`posteriorMissing: too many skills (${n} > ${MAX_NODES})`);
  const index = new Map(nodes.map((s, i) => [s, i]));
  // Bit masks: a state's bit i is set when skill i is MISSING.
  const parents = nodes.map((s) => (graph.get(s) ?? []).filter((p) => index.has(p)).reduce((m, p) => m | (1 << index.get(p)!), 0));
  const evs = evidence
    .map((e) => ({
      mask: e.skills.filter((s) => index.has(s)).reduce((m, s) => m | (1 << index.get(s)!), 0),
      correct: e.correct,
      guess: 1 / Math.max(e.options, 1),
    }))
    .filter((e) => e.mask !== 0);

  const missingWeight = new Array<number>(n).fill(0);
  let total = 0;
  for (let state = 0; state < 1 << n; state++) {
    let w = 1;
    for (let i = 0; i < n && w > 0; i++) {
      const pMiss = parents[i] === 0 ? PRIOR_MISSING : state & parents[i] ? 1 - LEAK : OWN_MISSING;
      w *= state & (1 << i) ? pMiss : 1 - pMiss;
    }
    for (const e of evs) {
      const pRight = state & e.mask ? e.guess : 1 - SLIP;
      w *= e.correct ? pRight : 1 - pRight;
    }
    total += w;
    for (let i = 0; i < n; i++) if (state & (1 << i)) missingWeight[i] += w;
  }
  return new Map(nodes.map((s, i) => [s, total > 0 ? missingWeight[i] / total : PRIOR_MISSING]));
}
