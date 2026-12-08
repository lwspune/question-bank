/**
 * Reshape plan: RMS CET Class 9 "Probability" (5 q). Every key re-solved and agreed. 3b42c7c5 carries a notice (11 sums or 36 outcomes; grace), never featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Probability",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Probability",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3b42c7c5", "9d67bcc8", "de5bb581", "f6103249", "9ec63262"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
