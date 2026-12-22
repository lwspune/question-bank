/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Alphabet and Number Tests" (33 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 33 stems and solutions (2026-12-22) and solved every key by hand: all 33 keys stand.
 * The ingest used five subtopics: "Address and Data Matching" (13), "Word Formation" (10),
 * "Arranging Letters and Digits" (7), "Letter Position and Alphabet Test" (2) and "Dictionary
 * Order" (1). No CHSL row sorts digits. The two letter-pair rows and the one dictionary row are
 * too few for pages of their own and all three run on the same alphabet order as the sorting
 * rows, so the 10 rows share one page with a new name, first in teaching order. Word Formation
 * and Address and Data Matching keep their rows. No row is flawed as printed; none carries a Note.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  order: "Alphabetical Order and Letter Positions",
  words: "Word Formation",
  matching: "Address and Data Matching",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Alphabet and Number Tests",
  subject: "Reasoning",
  order: [T.order, T.words, T.matching],
  byPrefix: {
    [T.order]: [
      "086b6919", "fc0e5006",
      "b41eb2c9", "d66ce23e", "dc831047", "ed86ce61", "fd4bea18",
      "af1320ab", "bd4a2220",
      "e65289a4",
    ],
    [T.words]: [
      "78a3541f", "7dbe73ce", "a2e45cfd", "c1b4e368", "f6c7ba12",
      "94f126f2", "c56546bf", "e2685829",
      "5ec78619", "78c46085",
    ],
    [T.matching]: [
      "1188c966", "3a984f7f", "437fae5d", "6973811a", "92d85ac7",
      "9f3eb610", "a9b855a3", "f2cf2021", "f6ea8d8d",
      "a48c7eec", "b57b7985", "e41705b9", "f479d46f",
    ],
  },
  expected: {
    [T.order]: 10,
    [T.words]: 10,
    [T.matching]: 13,
  },
  total: 33,
};

export default plan;
