/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Static GK "Art and Culture" (6 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 6 rows and solutions (2026-12-22, notes wave) and checked every key. The move filed all six
 * under "Art, Architecture and Heritage", but five of them ask about India's classical languages (the
 * year of the status, its purpose, a script's growth) and one about a natural World Heritage Site
 * (Sundarbans). Six rows make one page, renamed for what it teaches. No key is disputed and no row
 * carries a Note; 2aec478f says the status was given "by the Constitution of India" (it is a Government
 * of India decision), but its answer, 2004, is not in doubt, so it is tagged and never featured.
 * No PRIVATE row is known: the dump's 6 rows equal the manifest's count. If the real dry run names
 * one, file it here (the chapter has a single page).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  languages: "Classical Languages and Heritage Sites",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Static GK",
  chapter: "Art and Culture",
  order: [T.languages],
  byPrefix: {
    [T.languages]: ["2aec478f", "426420ae", "ac63d956", "ba670300", "caa19e86", "d32047fd"],
  },
  expected: {
    [T.languages]: 6,
  },
  total: 6,
};

export default plan;
