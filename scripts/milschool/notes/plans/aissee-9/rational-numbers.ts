/**
 * Reshape plan: AISSEE Class 9 "Rational Numbers" (14 q, 2020-2022 and 2024-2026). Every key re-solved and
 * agreed. Two pages: properties (laws, identities and inverses), then operations (order of operations,
 * comparing and recurring decimals; the bank's one "Comparing Numbers" row joins it).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { properties: "Properties of Rational Numbers", operations: "Operations on Rational Numbers" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Rational Numbers",
  order: [T.properties, T.operations],
  byPrefix: {
    [T.properties]: ["006b3262", "471e48ac", "4180b30c", "60197b28"],
    [T.operations]: ["5e46f279", "6244e2f2", "8db68955", "de1ed6be", "56759a54", "a73f70a2", "bc1503a5", "88f0e7cd", "5105437f", "d9a3afbd"],
  },
  expected: { [T.properties]: 4, [T.operations]: 10 },
  total: 14,
};

export default plan;
