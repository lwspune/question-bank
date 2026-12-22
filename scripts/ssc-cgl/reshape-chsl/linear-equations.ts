/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Linear Equations" (8 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 rows (2026-12-22, notes wave). The ingest used four subtopics: ages (4), word problems
 * (2), solving a system (1) and the number of solutions (1). The ages keep their page, since one fact
 * (the gap between two ages never changes) runs through all four. The other four rows are too few for
 * pages of their own and all start from the same move (write the equations, then eliminate), so they
 * share one page under a new name. 13b7b7d1 opens with a Note (SSC's provisional key gave "after 6
 * weeks"; the printed numbers give 7): tagged, never featured. No other key is disputed. The dump
 * lists PUBLIC rows only; no PRIVATE row was seen.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  equations: "Equations and Word Problems",
  ages: "Age Problems",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Quantitative Aptitude",
  chapter: "Linear Equations",
  order: [T.equations, T.ages],
  byPrefix: {
    [T.equations]: ["d1fbc6ff", "ebc4cb56", "f7ce9183", "13b7b7d1"],
    [T.ages]: ["4742e7ee", "75feb48e", "b6409140", "5c77c47d"],
  },
  expected: { [T.equations]: 4, [T.ages]: 4 },
  total: 8,
};

export default plan;
