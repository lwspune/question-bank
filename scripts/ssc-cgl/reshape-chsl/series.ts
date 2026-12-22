/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Series" (119 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 119 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed the
 * rows under ten subtopics, several of them tiny (Wrong Term Series 3, Letter Positions and Gaps 1).
 * CHSL has about a quarter of CGL's rows, so this cut is broader: single letters and letter clusters
 * share one page (both are position arithmetic); blank series with the rotating-letter pattern row;
 * every number series solved by differences on one page, including the alternating, nth-term and
 * wrong-term rows that use differences; then multiplying, then squares, cubes and primes (the prime
 * and square number pairs included); and letter-and-number terms last, since they reuse every rule.
 * Never featured: e2730652 (SSC's provisional key (9, 20); the primes give (11, 20)). It opens with
 * a Note.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  letters: "Letter Positions and Clusters",
  blanks: "Letter Series with Blanks",
  differences: "Difference Series",
  multiply: "Multiplication Series",
  powers: "Squares, Cubes and Primes",
  alphanumeric: "Alphanumeric and Pattern Series",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Series",
  subject: "Reasoning",
  order: [T.letters, T.blanks, T.differences, T.multiply, T.powers, T.alphanumeric],
  byPrefix: {
    [T.letters]: [
      "005b47ca", "177e3d87", "3bb3916b", "3e56bfbb", "c3abe091", "da461403", "e5aaa8a4", "e85d66df",
      "71c23fef",
      "4e8629e2", "1efe3f0f", "41b77fb0", "54d0ce67", "6262b84b", "8d63d265", "a9a40fd8", "cf3f0b5a",
      "e6a29347", "e9b41e4e", "0bb2a5e1", "291a6dc9", "362bab3c", "43ab9eb9", "5a3dce29", "f6a9a5dd",
      "fbe5a386",
    ],
    [T.blanks]: [
      "13ddf44e", "1b2f5267", "a201ad9d", "82f56a7e", "a072da0e", "ae0298aa",
      "4eda1458", "8c10c9ff", "8c2061b7", "1beb6440", "ba075631", "d2e1ad89", "50a04ed5",
    ],
    [T.differences]: [
      "05117eac", "1ca7b1cf", "4da3fa98", "5021d3fb", "56a8cf5c", "65e0c0c6", "93aadb85", "b8661f6f",
      "f0d648a2", "10cedffc", "4bc9a36a", "5d51d1e7", "7b958ce3", "836dd102", "a1c78b8f", "c6982623",
      "d0d3fc8a", "e098e910", "faeffd0b", "ab414c89", "bcca1417", "c6b7e267", "1ea73da9", "4f0e92a9",
      "6098cd5d", "674cfd22", "72c5ff59",
      "ab8926fe", "c1b8640c", "40830033", "9ea093f9",
      "36b1e118", "72389b14",
    ],
    [T.multiply]: [
      "56827826", "c00c4511", "1b2500f4", "e651911f",
      "8e2041fc", "904d2fed", "15770563", "d46e9038", "5d46ade3", "88d21590",
      "d283fcd6", "e2c82aed", "e2c363c6",
    ],
    [T.powers]: [
      "021fbdc2", "10857d39", "2230ec42", "2ddd8b58", "739d979a", "b9433f3f", "ca33488b", "cd869c2d",
      "e06ed981", "faa1a8f9", "feb76830",
      "6f11bb4d", "6f1c59f1", "d02773ce",
      "171f585c", "31356b8c", "d01a902d", "e2730652",
    ],
    [T.alphanumeric]: [
      "6bf2a114", "03a81913", "04baa5ac", "1f85bd5e", "d78c7086", "ef34adc3", "f194a1bc", "f57566bb",
      "615823fe",
      "0060b0ad", "19922874", "54cd0718", "5b811aad", "5e6488d0", "9f17d278", "b7a7cb39",
    ],
  },
  expected: {
    [T.letters]: 26,
    [T.blanks]: 13,
    [T.differences]: 33,
    [T.multiply]: 13,
    [T.powers]: 18,
    [T.alphanumeric]: 16,
  },
  total: 119,
};

export default plan;
