/**
 * Reshape plan: RMS CET Class 9 "Reaching the Age of Adolescence" (11 q). Every key re-solved and agreed. 59a0f596 carries a notice (22 pairs misprinted; grace), never featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Adolescence, Hormones and Sex Determination",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Reaching the Age of Adolescence",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["2aba92a1", "5aff96e6", "a34107a3", "59a0f596", "7889f846", "ef61dad3", "36a21e67", "567fd4e6", "5ce268e9", "695d2915", "6d19a2d6"],
  },
  expected: { [T.t0]: 11 },
  total: 11,
};

export default plan;
