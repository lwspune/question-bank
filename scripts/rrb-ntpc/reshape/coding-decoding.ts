/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Coding-Decoding" (50 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 50 stems and solutions (2026-12-22) and solved every key by hand. Every key agrees; no row
 * opens with a Note. The ingest filed them by what the code LOOKS like (Number and Symbol Coding 36,
 * Letter Coding 5, Word-Code Sentences 5, Position Values and Sums 2, Letter Shifts 2), but 46 of the
 * 50 are one move: two words (or sentences) and their shuffled codes, match what they share. Cut here
 * by how much they share: one letter or one word in common (read the shared pair off directly);
 * three letters in common (cancel them and pair the leftovers); and the four rows whose code follows
 * an alphabet rule (letter shifts and position sums), kept apart because no other page uses
 * alphabet positions. That last page has only 4 rows; there is no page whose method it shares.
 * No PRIVATE row is known for this chapter (the dump's 50 rows equal the manifest's count); if the
 * dry run names one, file it by its old subtopic: Number and Symbol Coding and Letter Coding to the
 * page that matches how many letters the two words share, Word-Code Sentences to the first page,
 * Letter Shifts and Position Values and Sums to the last page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  shared: "One Shared Letter or Word",
  leftover: "Three Shared Letters",
  rules: "Letter Shifts and Position Sums",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Coding-Decoding",
  order: [T.shared, T.leftover, T.rules],
  byPrefix: {
    [T.shared]: [
      "153c87fa", "229e36a6", "322b4e96", "5cd1d186", "65be48b7", "696749a2", "71ddd115", "74d79152",
      "a1424b39", "bcf0f81c", "d95fb797",
      "1e952248", "9e77c4d7", "c3531c12", "db80848a", "fcd637c7",
    ],
    [T.leftover]: [
      "0351925d", "0a912b90", "0e2981bc", "142866b1", "16fdab4f", "365b7650", "43388ab3", "4b594c13",
      "5a13fde5", "5b8af8f8", "677b8f14", "692222f3", "709fec1a", "91e6cda7", "aa5efbb3", "b00a57bf",
      "b1682c8d", "bc85792c", "c81779b5", "d099e165", "d2d3112a", "e4ad7dfd", "e6f10e87", "4918bd21",
      "4c6a67ae", "76535632", "95e6df0e", "b4fd4e55",
      "e387b6c4", "e4a05fda",
    ],
    [T.rules]: ["44b2c24c", "b0944eeb", "ddb7a008", "ff372bf9"],
  },
  expected: {
    [T.shared]: 16,
    [T.leftover]: 30,
    [T.rules]: 4,
  },
  total: 50,
};

export default plan;
