/**
 * Reshape plan: AISSEE Class 6 "Ratio, Proportion and Unitary Method" (24 q, 2020 and 2022-2026).
 * Every key re-solved and agreed; two pages (ratio, sharing and proportion; then the unitary method).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { ratio: "Ratio and Proportion", unitary: "Unitary Method" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Ratio, Proportion and Unitary Method",
  order: [T.ratio, T.unitary],
  byPrefix: {
    [T.ratio]: ["2f6e96b3", "6495f2c0", "b887f35d", "59df3c55", "f67d63ef", "76fae969", "bc8e96cb", "9b8228ab", "8a5aecca", "63709813"],
    [T.unitary]: ["eb3d61e2", "18540130", "c7d2ece8", "491b9d0f", "bcbc3cce", "bde58e0a", "e13ff3cd", "b31013fd", "7127ed15", "4245da98", "847baa5a", "6316331e", "b2c237b2", "be13ce36"],
  },
  expected: { [T.ratio]: 10, [T.unitary]: 14 },
  total: 24,
};

export default plan;
