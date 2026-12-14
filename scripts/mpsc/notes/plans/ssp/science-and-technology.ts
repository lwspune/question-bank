/**
 * Reshape plan: MPSC State Services Prelims "Science and Technology" (8 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sst.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Science and Technology",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "General Science",
  chapter: "Science and Technology",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["50cf062d", "1aa2a6ab", "98dc51a6", "049476a5", "e7372a06", "c1888894", "ce91b3cc", "4ad03bea"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
