/**
 * Reshape plan: AISSEE Class 9 "Ratio and Proportion" (6 q, 2020, 2021, 2024 and 2025). Every key re-solved
 * and agreed. One page: numbers from a ratio with the k method (a difference, ages, income and saving), and
 * a ratio from an equation or a value worked out from a ratio.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { ratio: "Working with Ratios" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Ratio and Proportion",
  order: [T.ratio],
  byPrefix: {
    [T.ratio]: ["c9034d25", "9d1c313f", "d7d6544e", "4b8064d4", "902bed1a", "80b3a07f"],
  },
  expected: { [T.ratio]: 6 },
  total: 6,
};

export default plan;
