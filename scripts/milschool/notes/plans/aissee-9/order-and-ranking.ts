/**
 * Reshape plan: AISSEE Class 9 "Order and Ranking" (13 q, 2021, 2022, 2024, 2025, 2026). Every key
 * re-solved and agreed. 98d15606 (books with blue covers, old, Gazetteers) is an attribute puzzle and
 * the three "logical order of words" rows are sequencing rather than ranking; all sit on page 2.
 * Positions and comparisons first, then seating rows, sorting by facts and putting words in order.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  ranks: "Positions and Comparisons",
  seating: "Seating and Word Order",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Order and Ranking",
  order: [T.ranks, T.seating],
  byPrefix: {
    [T.ranks]: ["9bb8488b", "db0f741e", "c6cd691f", "a818a3f8", "f29d1e81", "57832834", "3d6b3993"],
    [T.seating]: ["ef41d4c6", "c0e69633", "98d15606", "0a09b8ad", "5889604e", "95ba8409"],
  },
  expected: { [T.ranks]: 7, [T.seating]: 6 },
  total: 13,
};

export default plan;
