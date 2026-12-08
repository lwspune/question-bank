/**
 * Reshape plan: RMS CET Class 9 "Unitary Method and Direct and Inverse Proportion" (7 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Unitary Method and Proportion",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Unitary Method and Direct and Inverse Proportion",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["73c23dc0", "6a988f3a", "aaf5fea6", "ec1be9d4", "5f9ec3d5", "7b8609c0", "8832c06f"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
