/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Coding-Decoding" (70 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 70 stems and solutions (2026-12-22) and solved every key by hand: no key disputed, no row
 * flawed, no solution with a Note. The ingest filed the rows under six subtopics, three of which ask the
 * same thing (Number and Symbol Coding 15, Letter, Number and Word Codes 10, Letter Coding 4: two
 * four-letter words and their digit codes, find one letter). Letter Shifts has only 6 rows, so it joins
 * Position Values and Sums (9) on one alphabet page. The cut has three pages, in teaching order: coded
 * sentences (matching needs no alphabet), the same matching on letters and digits, and last every rule
 * that counts on alphabet positions (vowel and consonant shifts, letter sums, reverse sums).
 * The dump shows PUBLIC rows only; any PRIVATE row of this chapter goes on the page of its old subtopic
 * (Letter Shifts or Position Values and Sums to the alphabet page, any digit-code subtopic to Number and
 * Symbol Coding).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sentences: "Word-Code Sentences",
  symbols: "Number and Symbol Coding",
  positions: "Letter Shifts and Position Sums",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  chapter: "Coding-Decoding",
  subject: "Reasoning",
  order: [T.sentences, T.symbols, T.positions],
  byPrefix: {
    [T.sentences]: [
      "0eafa8a6", "1994eee4", "1c9d5b9b", "21b5b9a1", "29bdea73", "37462fe7", "3a24b01a", "439ad1b1",
      "4413a32b", "4abda4d5", "53de809f", "62205756", "7735781c", "7b0919b1", "8cfccf19", "91eb2eab",
      "91f5a896", "a7dd5cb3", "c52f42c3", "d6a25aa1", "e2c4b9b0", "e8525cde", "ed1089ea", "ee4087e4",
      "f5540843", "f73a21f3",
    ],
    [T.symbols]: [
      // the asked letter is in the second word
      "048ad427", "095a2ddd", "11eaea40", "122d542a", "1692949f", "1ba4c2e3", "28e14cd5", "36b873da",
      "377e3101", "38bcc4ca", "39a2e918", "48f91853", "4e96e556", "5c63fcb3", "5ea0377c", "65050e4e",
      "7a895d7e", "7a9f7a06", "aab8bf2d", "b00cb384", "b49dedff", "b526731a", "ba64ca3a", "eeca8810",
      "5c3c6c85",
      // the asked letter is in the first word
      "23c90b8d", "6a79f401", "8b41a7b1", "e3714173",
    ],
    [T.positions]: [
      // vowel and consonant shifts
      "141a8d27", "2cd8cebc", "2f537143", "7f464347", "992e6664", "d25ba618",
      // forward sums
      "060686ad", "0d833139", "11394744", "46f86129", "92781c72",
      // reverse sums
      "59d01a0f", "59d2381e", "8f010239", "a9d2cf26",
    ],
  },
  expected: {
    [T.sentences]: 26,
    [T.symbols]: 29,
    [T.positions]: 15,
  },
  total: 70,
};

export default plan;
