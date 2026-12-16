/**
 * Reshape plan: AISSEE Class 9 "Squares and Square Roots" (14 q, 2020-2022 and 2024-2026). Every key
 * re-solved and agreed. Two pages, the bank's own two subtopics unchanged: perfect squares (patterns,
 * the nearest square, the least square multiple), then square roots (of decimals and fractions, and
 * by prime factors).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { squares: "Perfect Squares", roots: "Square Roots" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Squares and Square Roots",
  order: [T.squares, T.roots],
  byPrefix: {
    [T.squares]: ["506b9114", "530adab0", "b1198d93", "660fd89f", "94b6892b", "b399e487", "7c0c49b4", "aa164236", "556a2bc9"],
    [T.roots]: ["1d47b62b", "5c939aa4", "d869d933", "4ded1858", "d9752e3e"],
  },
  expected: { [T.squares]: 9, [T.roots]: 5 },
  total: 14,
};

export default plan;
