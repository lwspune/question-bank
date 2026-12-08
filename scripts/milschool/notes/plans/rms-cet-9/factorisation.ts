/**
 * Reshape plan: RMS CET Class 9 "Factorisation" (7 q). Every key re-solved and agreed. da1c6951 carries a notice (misprinted; grace), never featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Factorisation",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Factorisation",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["6444cfc1", "ad5ecbcb", "d4cf7d34", "d8946d15", "2eb8eddc", "bc917be7", "da1c6951"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
