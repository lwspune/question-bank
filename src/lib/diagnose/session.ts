/**
 * One "Find what's missing" run after a wrong answer: which short question to ask next.
 *
 * Rules, in order (owner, 2026-12-12: at most 3 questions, spent confirming 1-2 gaps rather
 * than going 3 levels deep):
 *  A. the last probe was missed and its skill is still undecided -> ask that skill again;
 *  B. a gap is confirmed -> the most likely prerequisite of the deepest one, or stop when
 *     there is none left to ask (that gap is the root);
 *  C. otherwise the most likely gap among the missed question's skills and their
 *     prerequisites (nearer first on a tie).
 * Never past MAX_DEPTH levels below the missed question, never one skill more than twice,
 * never one question twice; stop once a gap is confirmed with nothing usable below it.
 */
import type { SkillGraph, SkillId } from "./graph";
import { ancestorsWithin } from "./graph";
import { CHAIN_CONFIRMED, CLEARED, CONFIRMED, missingOf, type Evidence } from "./belief";
import { MAX_NODES, posteriorMissing } from "./network";

export const PROBE_BUDGET = 3;
export const MAX_DEPTH = 2;
const MAX_PER_SKILL = 2;
/** Learn's checked questions always have four options (A-D, a CHECK in 0192). */
const PROBE_OPTIONS = 4;

export type ProbeAnswer = { skill: SkillId; itemId: string; correct: boolean; misconception?: string | null };

export type Session = {
  /** The skills the missed question needs. */
  directSkills: readonly SkillId[];
  /** The wrong answer that started the run. */
  missed: Evidence;
  /** The student's earlier answers, oldest first. */
  history: readonly Evidence[];
  probes: readonly ProbeAnswer[];
};

export type SkillContext = {
  graph: SkillGraph;
  /** Checked question ids per skill, in the order to ask them. */
  items: ReadonlyMap<SkillId, readonly string[]>;
  budget?: number;
  maxDepth?: number;
};

function probeEvidence(p: ProbeAnswer): Evidence {
  return { skills: [p.skill], correct: p.correct, options: PROBE_OPTIONS };
}

function allEvidence(s: Session): Evidence[] {
  return [...s.history, s.missed, ...s.probes.map(probeEvidence)];
}

/** The chance each candidate skill is missing, by graph inference over every answer. */
export function beliefsFor(s: Session, ctx: SkillContext): Map<SkillId, number> {
  return posteriorMissing(ctx.graph, [...candidates(s, ctx).keys()], allEvidence(s));
}

/** Wrong answers on questions that need this skill and nothing else. */
export function cleanMisses(s: Session, skill: SkillId): number {
  return allEvidence(s).filter((e) => !e.correct && e.skills.length === 1 && e.skills[0] === skill).length;
}

/**
 * Missing, said out loud only on 2+ consistent misses (owner, 2026-12-12), one of two ways:
 *  - two clean misses on the skill itself, and a chance of at least CONFIRMED;
 *  - one clean miss on it, a skill built on it (in this run) itself confirmed, and a chance
 *    of at least CHAIN_CONFIRMED. This chain of misses down the graph is what lets a run go
 *    one question per level.
 */
export function isConfirmed(
  s: Session,
  beliefs: ReadonlyMap<SkillId, number>,
  skill: SkillId,
  ctx?: SkillContext,
  seen: ReadonlySet<SkillId> = new Set(),
): boolean {
  const p = missingOf(beliefs, skill);
  const misses = cleanMisses(s, skill);
  if (misses >= 2 && p >= CONFIRMED) return true;
  if (misses < 1 || p < CHAIN_CONFIRMED || !ctx || seen.has(skill)) return false;
  const inRun = candidates(s, ctx);
  const next = new Set([...seen, skill]);
  for (const [dependent, needs] of ctx.graph) {
    if (inRun.has(dependent) && needs.includes(skill) && isConfirmed(s, beliefs, dependent, ctx, next)) return true;
  }
  return false;
}

/**
 * The skills a run may ask about, with their depth below the missed question. At most
 * MAX_NODES (the inference counts 2^n states): the walk is breadth-first, so cutting its tail
 * drops the farthest prerequisites and keeps the question's own skills and their nearest basis.
 */
export function candidates(s: Session, ctx: SkillContext): Map<SkillId, number> {
  const all = ancestorsWithin(ctx.graph, s.directSkills, ctx.maxDepth ?? MAX_DEPTH);
  return all.size <= MAX_NODES ? all : new Map([...all].slice(0, MAX_NODES));
}

export function nextProbe(s: Session, ctx: SkillContext): { skill: SkillId; itemId: string } | null {
  if (s.probes.length >= (ctx.budget ?? PROBE_BUDGET)) return null;
  const maxDepth = ctx.maxDepth ?? MAX_DEPTH;
  const depth = candidates(s, ctx);
  const beliefs = beliefsFor(s, ctx);
  const used = new Set(s.probes.map((p) => p.itemId));
  const timesAsked = (skill: SkillId) => s.probes.filter((p) => p.skill === skill).length;
  const freeItem = (skill: SkillId) => (ctx.items.get(skill) ?? []).find((i) => !used.has(i));
  const undecided = (skill: SkillId) => missingOf(beliefs, skill) > CLEARED && !isConfirmed(s, beliefs, skill, ctx);
  const usable = (skill: SkillId) =>
    depth.has(skill) && undecided(skill) && timesAsked(skill) < MAX_PER_SKILL && freeItem(skill) !== undefined;
  const ask = (skill: SkillId) => ({ skill, itemId: freeItem(skill)! });

  const last = s.probes.at(-1);
  // A. Confirm a fresh miss.
  if (last && !last.correct && usable(last.skill)) return ask(last.skill);
  // B. Dig below the deepest confirmed gap; when there is nowhere to dig, it is the root: stop.
  const confirmed = [...depth.keys()].filter((k) => isConfirmed(s, beliefs, k, ctx));
  if (confirmed.length) {
    const root = deepest(confirmed, beliefs, depth);
    const below = depth.get(root)! < maxDepth ? (ctx.graph.get(root) ?? []).filter(usable) : [];
    return below.length ? ask(best(below, beliefs, depth)) : null;
  }
  // C. The most likely gap.
  const open = [...depth.keys()].filter(usable);
  return open.length ? ask(best(open, beliefs, depth)) : null;
}

/** The most basic of these skills: farthest below the missed question, then most likely missing. */
export function deepest(skills: SkillId[], beliefs: ReadonlyMap<SkillId, number>, depth: ReadonlyMap<SkillId, number>): SkillId {
  return [...skills].sort((a, b) => {
    const dd = (depth.get(b) ?? 0) - (depth.get(a) ?? 0);
    return dd !== 0 ? dd : missingOf(beliefs, b) - missingOf(beliefs, a);
  })[0];
}

/** Highest chance of missing, then nearer to the missed question, then graph order. */
function best(skills: SkillId[], beliefs: ReadonlyMap<SkillId, number>, depth: ReadonlyMap<SkillId, number>): SkillId {
  return [...skills].sort((a, b) => {
    const dp = missingOf(beliefs, b) - missingOf(beliefs, a);
    if (Math.abs(dp) > 1e-9) return dp;
    return (depth.get(a) ?? 0) - (depth.get(b) ?? 0);
  })[0];
}
