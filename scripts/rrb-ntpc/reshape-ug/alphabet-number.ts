/**
 * Reshape plan: RRB NTPC Undergraduate "Alphabet and Number Tests" (81 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 81 stems and solutions (2026-12-22) and solved every key: all stand. The ingest filed them
 * under four subtopics. "Letter Position and Alphabet Test" (28 rows) held three methods: picking
 * letters from a printed row (kept here, with the three Dictionary Order rows, too few for a page and
 * the same letter-rank comparison), sorting a word's letters and then reading two places (moved to
 * "Arranging Letters and Digits", which already held the same sort-then-read rows for digits), and
 * the vowel and consonant rules (moved to "Letter Shifts", with the three shift-then-sort rows).
 * "Digit Operations" gives its three sort-then-add rows to Arranging and keeps the 19 odd-and-even
 * rule rows; Arranging gives its one shift-then-sort row (5a9ec8a9) to Letter Shifts.
 * Never featured: 46e45dbb (its solution opens with a Note: "Three" and "More than one" are both true).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 81 rows in this chapter, the same as the
 * dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  positions: "Letter Position and Alphabet Test",
  arranging: "Arranging Letters and Digits",
  shifts: "Letter Shifts",
  digits: "Digit Operations",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Alphabet and Number Tests",
  order: [T.positions, T.arranging, T.shifts, T.digits],
  byPrefix: {
    [T.positions]: [
      // letters picked from a printed row
      "46e45dbb", "4eabab65", "824bc087", "ad4a7b2a", "b67f0fe7", "f381aa98",
      // dictionary order
      "44543ef1", "efcbe940", "f6c73c15",
    ],
    [T.arranging]: [
      // places that stay the same after sorting (letters, then digits)
      "9f689a43", "0cb0cd35", "8d5571f8", "b2126dcb",
      "1e7640c7", "24174d85", "42dfcdb7", "4a9f1e10", "4f60431a", "51fb8a74", "659b069f", "66aa8b80",
      "76c7517d", "889a3abc", "b5441421", "d8cc8aa1", "dd553c2f", "e5a19bd5", "ff87deb6",
      // sorted word, letters between two places
      "081eacc0", "1287a220", "5cd6b6b9", "6ad2cb51", "6bce6942", "425d43e2", "5d275f1d", "75e53dfd",
      "864a8989", "9109232e", "dea22e9f",
      // sorted digits, two places added
      "1090fdcd", "43d52e04", "cd5307f8", "39257ced", "7c765473", "fd00fe02",
    ],
    [T.shifts]: [
      // vowel and consonant rule, read one place
      "0198f856", "24fd2220", "364f9a84", "62945b83", "be8f41c6",
      // letters that appear twice
      "0bcbcf18", "1b28493e", "4cf4a823", "50f33b36", "843498b2", "ae7d7d83", "b9c1a0a4", "d44b81c0",
      "faff2d50",
      // shift every letter, then sort
      "59a16613", "c1566bd2", "5a9ec8a9",
    ],
    [T.digits]: [
      // odd and even rule, read one or two places
      "0531951d", "0b4faee2", "483d2a75", "73847082", "c190956c", "d4176c30", "d99bf8a1",
      // digits that appear more than once
      "092d728b", "18fbf634", "34c3811e", "6a38bd94", "6eb63824", "7be66458", "b5dcca5b", "cc687707",
      // highest, lowest and digit sums
      "29c47d8c", "44b7dc6b", "92608852", "cef6994b",
    ],
  },
  expected: {
    [T.positions]: 9,
    [T.arranging]: 36,
    [T.shifts]: 17,
    [T.digits]: 19,
  },
  total: 81,
};

export default plan;
