/**
 * Reshape plan: RMS CET Class 9 "Squares and Square Roots" (9 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Squares and Square Roots",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Squares and Square Roots",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["efeab94a", "f9fe5dec", "0580b959", "72dae6cd", "7aaf0e21", "7afe8aad", "869d0b08", "c0de81a0", "c9b7664c"],
  },
  expected: { [T.t0]: 9 },
  total: 9,
};

export default plan;
