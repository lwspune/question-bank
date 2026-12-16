/**
 * Reshape plan: AISSEE Class 9 "Mathematical Operations" (20 q, all six papers 2020, 2021, 2022,
 * 2024, 2025, 2026). Every key re-solved and agreed; every figure row checked on its figure.
 * a4a5c297 (fourth proportional) and 42087dab (two equations) are arithmetic filed here; they sit on
 * the first page. Signs, clues and proportion first, then number grids and wheels, then figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  symbols: "Symbols and Number Puzzles",
  grids: "Number Grids and Wheels",
  figures: "Numbers in Figures",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Mathematical Operations",
  order: [T.symbols, T.grids, T.figures],
  byPrefix: {
    [T.symbols]: ["6e997b85", "1c24f0e7", "a4a5c297", "42087dab", "a6be78f4", "e1e9edbc", "f00c7c0b", "9a64d084"],
    [T.grids]: ["3a240831", "4d7ab24c", "c834c879", "22e84d59", "d5aec24b", "6bd185f1"],
    [T.figures]: ["50342be4", "cb4b212a", "66472802", "f6644bce", "89f5d6af", "5828c945"],
  },
  expected: { [T.symbols]: 8, [T.grids]: 6, [T.figures]: 6 },
  total: 20,
};

export default plan;
