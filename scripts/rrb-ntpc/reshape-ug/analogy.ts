/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Analogy" (126 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 126 stems and solutions (2026-12-22) and re-solved every key by hand: every key agrees
 * and no row opens with a Note. The bank holds no word analogy at all: every row compares letters,
 * numbers, or letters joined to a number. The ingest filed them under five subtopics, one of them a
 * single row (Square and Cube Rules) and one named for words it does not hold. Cut here by the
 * method that solves the row: one shift for every letter (four-letter words and three-letter pairs,
 * with the three pairs whose clusters also carry an inner pattern); a different shift for each
 * position; triads of two-letter clusters, which add a step between clusters; letters moved rather
 * than changed; number pairs and number sets (the one squares row folds in, since its method is the
 * same: test one operation on the first pair, confirm on the second); and letter pairs with a number,
 * last, since they use a letter shift and a number rule at once.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 126 Analogy rows, the same as the dump,
 * so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  letters: "Letter Analogy",
  shifts: "Letter Shift Patterns",
  triads: "Letter Cluster Triads",
  rearrange: "Letter Rearrangement",
  numbers: "Number Set Analogy",
  mixed: "Letter and Number Pairs",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Analogy",
  order: [T.letters, T.shifts, T.triads, T.rearrange, T.numbers, T.mixed],
  byPrefix: {
    [T.letters]: [
      // four-letter words, one shift for every letter
      "0ad0d4d7", "13ef7dba", "159a2a71", "185e3131", "191a7151", "1c407018", "1d78cf1c", "1d863f5a",
      "2497711f", "29e0c8e5", "413ad6a0", "8c023853", "8eb2652c", "89c054bd", "ad7c422b", "b289b1bd",
      "c65b1444", "cef1b543", "ebeed29e", "fe7fa384",
      // three-letter pairs, one shift for every letter
      "1c82b8f6", "2120fc21", "705a95b0", "c1b29bff", "a1230ec5", "a4ef60a8", "f821b63b",
      // pairs whose clusters also carry an inner pattern
      "5af57dac", "7dcfed61", "7e4888b3",
    ],
    [T.shifts]: [
      "2502b2bf", "47338457", "4da11d78", "5de0ab9c", "afba19be", "c56af0a2", "cdc84f57", "ea8614ef",
      "14387a63", "1c2d94c4", "5dbbed7e", "61f340ca", "68846cc4", "862546c1", "94165586", "a02582ee",
      "aa4a0963",
    ],
    [T.triads]: [
      "274f128b", "351e79ba", "3b4158f7", "3c0fae6f", "76e2b475", "89e606f6", "91db7000", "95268f61",
      "952b34f5", "a79953d0", "aff0d7ec", "bfbf770f",
    ],
    [T.rearrange]: [
      "2bf792b3", "464f95d5", "47105f51", "4b3df0a3", "84ae98fb", "874c8420", "925829cd", "c58f7591",
      "c740fec4", "e294d097", "ec0cca1c", "fa055d25",
    ],
    [T.numbers]: [
      // pairs: one or two operations on the first number (squares included)
      "119eba15", "20803ed4", "481b8357", "65b5e7b7", "668cfa45", "692a7218", "6b72834f", "7736dc9b",
      "911143c2", "a777d1bc", "e996cc20",
      // sets of three
      "1c41905a", "22ced182", "281fbf62", "2d99befd", "37c732bf", "402e3bfb", "43dda6fd", "4b45cbdb",
      "4c2fd67a", "57b746f4", "5aa9ea7c", "8ab4f828", "913f4d03", "93a21ff0", "c7efd6a0", "c90ca834",
      "e0a72edf", "ea672c6c", "eae899e5", "fa3435bf",
    ],
    [T.mixed]: [
      "07cfda15", "09ab2ddb", "118668e5", "222fd46b", "2e7b641d", "3525599a", "4ae7308b", "5a3aa001",
      "95482053", "98819789", "9e783a70", "a67c632b", "a78d7018", "ab057988", "b850e30d", "bb12792c",
      "ce85ecc1", "d4b03107", "d4b92dfb", "d93aa5ba", "e9b52789", "f0d63d45", "f24a7525", "f29fa489",
    ],
  },
  expected: {
    [T.letters]: 30,
    [T.shifts]: 17,
    [T.triads]: 12,
    [T.rearrange]: 12,
    [T.numbers]: 31,
    [T.mixed]: 24,
  },
  total: 126,
};

export default plan;
