/**
 * Reshape plan: MPSC State Services Prelims "Ecology and Ecosystems" (14 q). Keys are MPSC final keys, read against each stored solution; rows with no solution solved by hand where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sec.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Ecology and the Environment",
  t1: "Ecosystem Structure and Function",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Environment",
  chapter: "Ecology and Ecosystems",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["0c8f51c8", "48408e7d", "94df11a1", "ea2aa78b", "2e1b66b3", "95b680ba", "e4262e10"],
    [T.t1]: ["85d361b2", "f6d1b95a", "172bac8b", "bbaf1a79", "7a45c801", "f794c67d", "a675cfa3"],
  },
  expected: { [T.t0]: 7, [T.t1]: 7 },
  total: 14,
};

export default plan;
