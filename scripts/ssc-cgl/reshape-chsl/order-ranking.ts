/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Order, Ranking and Arrangement" (37 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 37 stems and solutions (2026-12-22) and solved every key by hand; all 37 are from the
 * 2025 shifts. The ingest used three subtopics: "Ranking and Position" (25), "Linear and Circular
 * Seating" (9) and "Scheduling and Puzzles" (3). Six of the 25 ranking rows are not ranks in a row
 * at all but size comparisons (lengths, prices, depths, radii, thickness), which are solved by
 * building one chain from the clues; they join the three puzzle rows (a stack of boxes, birth years,
 * a city and colour grid), which use the same "place the certain clue first" method, on a page with
 * a new name. Ranks in a row come first (the arithmetic), seating next (ranks plus a facing
 * direction), the chain and puzzle page last.
 * Never featured: 76fe5cc2 (its solution opens with a Note: SSC's provisional key says
 * "impossible", the positions give 6).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  ranks: "Ranking and Position",
  seating: "Linear and Circular Seating",
  puzzles: "Comparison and Ordering Puzzles",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Order, Ranking and Arrangement",
  subject: "Reasoning",
  order: [T.ranks, T.seating, T.puzzles],
  byPrefix: {
    [T.ranks]: [
      "799ecf1b", "84d92cc8", "920937b2", "fe23d0b5", "c16903d6", "f041e36d",
      "3dd5f404", "6e6f26f0",
      "13fa433a", "691cf4dd", "715f85ce", "e77aff7e", "76fe5cc2",
      "203e4d63", "37e8af26", "824997db", "9cc06da9", "d1a2a73e", "e572490f",
    ],
    [T.seating]: [
      "92ee58ff", "c945fd13",
      "1263a152", "5bd9bc80",
      "07a6e104", "a58c12e7", "a67d7e9d", "af422106", "c6d25f90",
    ],
    [T.puzzles]: [
      "0f7027b4", "97768e0f", "f3196169",
      "816879f3", "b0f80b4e", "fe95d9a9",
      "006b3687", "85e55576", "d344fa91",
    ],
  },
  expected: {
    [T.ranks]: 19,
    [T.seating]: 9,
    [T.puzzles]: 9,
  },
  total: 37,
};

export default plan;
