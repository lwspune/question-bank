/**
 * Reshape plan: AISSEE Class 9 "Unitary Method and Direct and Inverse Proportion" (8 q, 2020, 2021, 2024
 * and 2025). Seven keys re-solved and agreed; dd328f52 (2025 Q10) has no starred option and no solution, and
 * no option fits the tables, so it is flawed and never featured. One page: the unitary method, direct
 * proportion and inverse proportion.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { proportion: "Direct and Inverse Proportion" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Unitary Method and Direct and Inverse Proportion",
  order: [T.proportion],
  byPrefix: {
    [T.proportion]: ["af122d25", "831b6c3e", "51eca0dd", "dd328f52", "53fbb1bc", "ca1865e3", "8ddf40da", "9ec3d3c0"],
  },
  expected: { [T.proportion]: 8 },
  total: 8,
};

export default plan;
