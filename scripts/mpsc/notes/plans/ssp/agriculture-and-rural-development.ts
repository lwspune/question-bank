/**
 * Reshape plan: MPSC State Services Prelims "Agriculture and Rural Development" (15 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sar.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Land Reforms, Food Security and Farm Schemes",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Economics",
  chapter: "Agriculture and Rural Development",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["6b752495", "83dc1cf1", "ad6d405d", "5dc2f6f0", "d176ebc6", "6bb78f55", "dc675db5", "224d3fdf", "be343573", "ed0262a0", "91928d18", "fd714cab", "ad5f5df3", "3218b1a9", "20e2760b"],
  },
  expected: { [T.t0]: 15 },
  total: 15,
};

export default plan;
