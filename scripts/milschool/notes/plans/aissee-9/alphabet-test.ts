/**
 * Reshape plan: AISSEE Class 9 "Alphabet Test" (12 q, 2020, 2021, 2024, 2025, 2026). Every key
 * re-solved and agreed. d675c107 (count K G N, 2020) carries a notice (option 5 printed twice; order
 * unclear) and is never featured. Dictionary order and making words first, then positions and
 * patterns in a row of letters.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Dictionary Order and Word Making",
  rows: "Letter Rows and Positions",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Alphabet Test",
  order: [T.words, T.rows],
  byPrefix: {
    [T.words]: ["a8f70324", "f0e460ff", "9c215f81", "65b7fbf1", "f86f9403", "f06fd4e0", "660aadb8", "71331a77"],
    [T.rows]: ["cb795be8", "d675c107", "0ac370aa", "9a302131"],
  },
  expected: { [T.words]: 8, [T.rows]: 4 },
  total: 12,
};

export default plan;
