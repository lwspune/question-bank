/**
 * Reshape plan: AISSEE Class 9 "Pollution of Air and Water" (8 q, 2020, 2021, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: what air is made of, air pollution and the greenhouse effect, and clean water and rainwater harvesting.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { air: "Air, Pollution and Water" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Pollution of Air and Water",
  order: [T.air],
  byPrefix: {
    [T.air]: ["64acf8c2", "7b19f1eb", "e722b87d", "74442404", "fa76735b", "0b946eda", "c5c7a6e5", "f051bb03"],
  },
  expected: { [T.air]: 8 },
  total: 8,
};

export default plan;
