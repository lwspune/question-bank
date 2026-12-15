/**
 * Reshape plan: MPSC State Services Prelims "Environmental Laws and Institutions" (16 q). Keys are MPSC final keys, read against each stored solution; rows with no solution solved by hand where a page features them.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sel.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "International Agreements and Conferences",
  t1: "Indian Laws and Institutions",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Environment",
  chapter: "Environmental Laws and Institutions",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["616eeacc", "d8871972", "fd725b4f", "f7195a8a", "a4f9119e", "acd884be", "421f335b", "010453c9", "00809efd", "5af17f84"],
    [T.t1]: ["7743fe7a", "cdcf0d7a", "38bf4b54", "e0104c49", "b5e521e0", "99383114"],
  },
  expected: { [T.t0]: 10, [T.t1]: 6 },
  total: 16,
};

export default plan;
