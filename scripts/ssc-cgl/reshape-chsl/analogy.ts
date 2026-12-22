/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Analogy" (59 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 59 stems and solutions (2026-12-22) and solved every key by hand; every key stands.
 * The ingest filed the rows under six subtopics, two of them tiny (Square and Cube Rules 4,
 * Letter Rearrangement 4). CHSL has about an eighth of CGL's rows, so the cut is broader and
 * follows the method that solves the row: word relations; letter shifts (one shift, a pattern of
 * shifts, and the letter-number clusters whose letters shift while the number follows its own
 * rule); letters that are moved rather than changed (reversal, a letter carried to the front, a
 * swap followed by a shift, including the one letter-number cluster that swaps); number pairs,
 * with the squares and cubes rows folded in; and number sets.
 * Never featured: 2b54e3d3, 4132e591 (Hindi-only prints; their solutions open with a Note).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  words: "Word Analogy",
  letters: "Letter Analogy",
  rearrangement: "Letter Rearrangement",
  numbers: "Number Analogy",
  sets: "Number Set Analogy",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Analogy",
  subject: "Reasoning",
  order: [T.words, T.letters, T.rearrangement, T.numbers, T.sets],
  byPrefix: {
    [T.words]: [
      "01809cc0", "2b54e3d3", "458e328e", "d9ca2cd1",
      "084f92f1", "a57bdfb6", "cd9f9d1e",
      "18a93b02", "6e4a776d", "7dc1b7b0", "b24f12e3", "4132e591",
    ],
    [T.letters]: [
      "8c54b686", "478a9cc2", "adb54abe", "bc38e3a1", "bdfd39cc", "d2dd746b", "8abc4651",
      "302e240d", "48eb8b65", "661b5790", "9211b6f6", "92fd00e8", "95264c4e", "e7c11aeb",
      "7fc71d84", "c61e3e7f", "cc3ef1e1",
    ],
    [T.rearrangement]: [
      "170afa00", "526f8f08", "f1f30207",
      "fdbbfa27", "ee1a117d", "773d796b", "d9779298",
    ],
    [T.numbers]: [
      "2e929666", "93d91abc", "d82600fd", "12b20b0e", "98f22e68",
      "e9bcc072", "2875416f",
      "39073aff", "735c01cb", "964e2027", "35a58f70", "61071f84", "1e16e49b", "3e2b2c76",
    ],
    [T.sets]: [
      "05fb5007", "515f2f8d", "6bafa4a8", "74d8ccf6",
      "408dcdd6", "477098cb", "59fb9ba6", "e1d96f16", "fd3a7eb5",
    ],
  },
  expected: {
    [T.words]: 12,
    [T.letters]: 17,
    [T.rearrangement]: 7,
    [T.numbers]: 14,
    [T.sets]: 9,
  },
  total: 59,
};

export default plan;
