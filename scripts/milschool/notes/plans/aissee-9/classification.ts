/**
 * Reshape plan: AISSEE Class 9 "Classification" (11 q, 2020, 2021, 2024, 2025, 2026). Every key
 * re-solved and agreed; 56d988e1 checked on its figure. Odd numbers and number groups first, then odd
 * letter groups, words and figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  numbers: "Odd Number Out",
  letters: "Odd Letters, Words and Figures",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Classification",
  order: [T.numbers, T.letters],
  byPrefix: {
    [T.numbers]: ["5b246a6c", "e31d5207", "6351a552", "f57a50e8"],
    [T.letters]: ["e4813ab8", "bbc6598c", "8d159f6c", "85a8b194", "339842b6", "4269542b", "56d988e1"],
  },
  expected: { [T.numbers]: 4, [T.letters]: 7 },
  total: 11,
};

export default plan;
