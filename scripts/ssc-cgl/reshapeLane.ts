/**
 * Which exam a re-cut plan (scripts/ssc-cgl/reshape.ts) moves, and where its source of record lives.
 * Pure. Since the 2026-12-22 notes wave one tool re-cuts five exam rows that share the TCS transcript
 * format (scripts/ssc-cgl/lib.ts): SSC CGL Tier I and II and SSC CHSL (this lane, ids `t1-`, `t2-`,
 * `chsl-t1-`) and RRB NTPC Graduate and Undergraduate (scripts/rrb-ntpc, ids `g1-`, `u1-`). A plan
 * written before lanes existed has no `lane` and stays CGL, Tier I unless it says `tier: 2`.
 */

export type LaneKey = "cgl" | "cgl-t2" | "chsl" | "rrb" | "rrb-ug";

export const LANE_EXAM: Record<LaneKey, string> = {
  cgl: "SSC CGL",
  "cgl-t2": "SSC CGL Tier II",
  chsl: "SSC CHSL",
  rrb: "RRB NTPC",
  "rrb-ug": "RRB NTPC Undergraduate",
};

const SHIFT_PREFIX: Record<LaneKey, string> = { cgl: "t1-", "cgl-t2": "t2-", chsl: "chsl-t1-", rrb: "g1-", "rrb-ug": "u1-" };

/** Lanes whose transcripts, repeats and catalog live in scripts/rrb-ntpc. */
export const isRrbLane = (lane: LaneKey): boolean => lane === "rrb" || lane === "rrb-ug";

export function laneOfPlan(plan: { tier?: 1 | 2; lane?: LaneKey }): LaneKey {
  if (!plan.lane) return plan.tier === 2 ? "cgl-t2" : "cgl";
  if (plan.tier !== undefined && !((plan.lane === "cgl" && plan.tier === 1) || (plan.lane === "cgl-t2" && plan.tier === 2))) {
    throw new Error(`plan says lane "${plan.lane}" and tier ${plan.tier}: give the lane alone`);
  }
  return plan.lane;
}

/** The lane's own shift ids, in the order given. */
export const laneShiftIds = (lane: LaneKey, ids: string[]): string[] => ids.filter((id) => id.startsWith(SHIFT_PREFIX[lane]));

type Chapter = { chapter: string; subtopics: string[] };

/**
 * RRB's catalog-authored.json is subject -> chapters, merged over the SSC names by
 * scripts/rrb-ntpc/seed-catalog.ts. Add the names a chapter lacks to both files; inputs untouched.
 */
export function addLaneCatalogSubtopics(catalog: Record<string, Chapter[]>, authored: Record<string, Chapter[]>, subject: string, chapter: string, names: string[]) {
  const next = structuredClone(catalog);
  const auth = structuredClone(authored);
  const entry = next[subject]?.find((c) => c.chapter === chapter);
  if (!entry) throw new Error(`the catalog has no ${subject} chapter "${chapter}"`);
  const added = names.filter((n, i) => !entry.subtopics.includes(n) && names.indexOf(n) === i);
  if (!added.length) return { catalog: next, authored: auth, added };
  entry.subtopics.push(...added);
  const list = (auth[subject] ??= []);
  const own = list.find((c) => c.chapter === chapter);
  if (own) own.subtopics.push(...added);
  else list.push({ chapter, subtopics: [...added] });
  return { catalog: next, authored: auth, added };
}
