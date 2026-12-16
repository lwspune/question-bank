/**
 * Reshape plan: AISSEE Class 9 "Coal and Petroleum" (8 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: fossil fuels and the products of coal, and petroleum, its fractions and natural gas.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { fuels: "Coal, Petroleum and Natural Gas" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Coal and Petroleum",
  order: [T.fuels],
  byPrefix: {
    [T.fuels]: ["cbf8e7d9", "2882af1c", "ea66d490", "fff6d1af", "2e27965e", "f053c0ff", "66048b3b", "4108e155"],
  },
  expected: { [T.fuels]: 8 },
  total: 8,
};

export default plan;
