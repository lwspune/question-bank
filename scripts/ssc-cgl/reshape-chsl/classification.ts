/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Classification" (31 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 31 stems and solutions (2026-12-22) and solved every key by hand; every key stands and
 * no row is flawed as printed. The ingest filed the rows under seven subtopics, five of them under
 * 8 rows (Number Pairs 3, Number Triads and Sets 3, Number Classification 1, Letter Gap Patterns 2,
 * Letter, Number and Symbol Groups 7). CHSL has about a seventh of CGL's rows, so the cut is broader
 * and follows the method that solves the row: numbers (a single number's property, a pair rule, a
 * set of three), letter clusters (equal or growing forward steps, steps that change direction, and
 * the two gap rows), letter-number pairs (the letter part and the number part tested apart), and
 * words. Never featured: none needed (no row carries a Note, no key is disputed).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  numbers: "Number Classification",
  letters: "Letter Classification",
  mixed: "Letter, Number and Symbol Groups",
  words: "Word Classification",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Classification",
  subject: "Reasoning",
  order: [T.numbers, T.letters, T.mixed, T.words],
  byPrefix: {
    [T.numbers]: [
      "a6f53b61",
      "092fc56f", "bc844842", "db3f9874",
      "6b8f4b54", "a90df620", "d16d4590",
    ],
    [T.letters]: [
      "678aaee5", "c93ce9d7", "f3a448fc", "1ad99850", "b3867808",
      "9c7396f6", "dda8d87c", "fb29faf3", "324d2e0b", "b438d9f1",
    ],
    [T.mixed]: [
      "1f872223", "6b109654", "e48fb09d",
      "32c24fb5", "60d901c1", "7a2f1d98", "7edea568",
    ],
    [T.words]: [
      "53da9bae", "b7a27451",
      "aba26e89", "f7814875", "f9823145",
      "21e2f7ba", "fdf770bb",
    ],
  },
  expected: {
    [T.numbers]: 7,
    [T.letters]: 10,
    [T.mixed]: 7,
    [T.words]: 7,
  },
  total: 31,
};

export default plan;
