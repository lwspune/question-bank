/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Coding-Decoding" (36 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 36 stems and solutions (2026-12-22) and solved every key by hand: no key disputed, no row
 * flawed. The ingest filed the rows under six subtopics, three of them tiny (Letter Coding 1, Position
 * Values and Sums 2, Reversal and Opposite Letters 2). This cut has four pages, in teaching order:
 * coded sentences first (matching common words with common codes needs no alphabet), then the same
 * matching done on letters and digits (the letter-count row joins it), then letter shifts, and last
 * every rule built on top of shifts: writing the word backwards, rearranging positions, reverse
 * alphabet numbers and their sums.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  sentences: "Word-Code Sentences",
  symbols: "Number and Symbol Coding",
  shifts: "Letter Shifts",
  reversal: "Reversal and Opposite Letters",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Coding-Decoding",
  subject: "Reasoning",
  order: [T.sentences, T.symbols, T.shifts, T.reversal],
  byPrefix: {
    [T.sentences]: [
      "57422a78", "6092d054", "9aabac9e", "9ec796c2", "d4c5553b", "ffb64be8",
      "76531c1c", "1fdb95ce", "d4b292b4",
    ],
    [T.symbols]: [
      "023a73e7", "17a8d6b7", "32ea1253", "5523c67c", "86ba813b",
      "695013d3", "f057bd72",
      "bca2d7a0",
    ],
    [T.shifts]: [
      "2c0f8896", "2ea3a9e2", "6d93de5f", "d5a05c7b",
      "3cd999b8", "84127d99", "864ab8aa", "9cca9ba9", "c31fa141",
      "bd5d6640",
    ],
    [T.reversal]: [
      "946489c4", "cb34fbb5",
      "52b6d8e2", "b0e88ea1", "b619955d", "ff11742f",
      "8b458152", "106e27e8", "c979320c",
    ],
  },
  expected: {
    [T.sentences]: 9,
    [T.symbols]: 8,
    [T.shifts]: 10,
    [T.reversal]: 9,
  },
  total: 36,
};

export default plan;
