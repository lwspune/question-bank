/**
 * Reshape plan: RMS CET Class 9 "Nutrition, Respiration and the Human Body" (5 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Plants and the Human Body",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Nutrition, Respiration and the Human Body",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["4246c2a6", "d65cac12", "876fc2b7", "6e14520f", "a753aa86"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
