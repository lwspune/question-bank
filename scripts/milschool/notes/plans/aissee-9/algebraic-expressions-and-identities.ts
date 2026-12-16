/**
 * Reshape plan: AISSEE Class 9 "Algebraic Expressions and Identities" (19 q, 2020-2022 and 2024-2026).
 * Every key re-solved; cb6bee5a carries a notice (NTA's key 100, working gives 160): kept, never featured.
 * Two pages (operations on expressions, then the standard identities).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { operations: "Operations on Expressions", identities: "Standard Identities" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Algebraic Expressions and Identities",
  order: [T.operations, T.identities],
  byPrefix: {
    [T.operations]: ["e02befa9", "966e6960", "ac7f6e2e", "15c01c4c", "9cd48a1a", "b0d8b8cf", "f9125751", "5ce8c2b4"],
    [T.identities]: ["66c24998", "3df89ba8", "618db6f5", "dc7b7b31", "cb6bee5a", "1b616e05", "bdcecaf6", "ce441095", "3acd0bbc", "5f157926", "b0f7390c"],
  },
  expected: { [T.operations]: 8, [T.identities]: 11 },
  total: 19,
};

export default plan;
