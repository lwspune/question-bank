/**
 * Reshape plan: RMS CET Class 9 "Reproduction in Animals" (7 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Reproduction in Animals",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Reproduction in Animals",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3f062cd5", "40803430", "eb376ea4", "a8441c21", "abed5c45", "f0821dd4", "90e7b798"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
