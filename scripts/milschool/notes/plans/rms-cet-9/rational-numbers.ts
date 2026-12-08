/**
 * Reshape plan: RMS CET Class 9 "Rational Numbers" (6 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Rational Numbers",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Rational Numbers",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3e53506f", "7b81686a", "a5acaef9", "a99adc8b", "6d8c06c6", "cbc33fc9"],
  },
  expected: { [T.t0]: 6 },
  total: 6,
};

export default plan;
