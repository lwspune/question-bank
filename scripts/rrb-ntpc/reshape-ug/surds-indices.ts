/**
 * Reshape plan: RRB NTPC Undergraduate "Surds, Indices and Simplification" (83 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 83 stems and solutions (2026-12-22). The ingest filed them under nine subtopics, three of
 * them holding one to three rows. Cut here by the method that solves the row: whole-number BODMAS and
 * brackets (with the bar and a whole-number "of"); fractions and decimals (mixed numbers, decimal
 * equivalents, moving the point, one missing-number row); the long fraction chains with "of" that
 * RRB set in almost every Undergraduate shift; square roots, nested roots and surds; the laws of
 * indices with one base; and exponential equations (reciprocal bases, and a^x minus a^(x-1)).
 * Never featured: 738d25fb (its solution opens with a Note: the tentative key differs from BODMAS).
 * The dump lists PUBLIC rows only; any PRIVATE row the dry run names goes to the page of its old
 * subtopic (Simplification of Expressions and Missing Numbers to Fractions and Decimals, Indices
 * and Square Roots, Continued Fractions and Nested Radicals, Surds to Square Roots and Surds).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  brackets: "BODMAS and Brackets",
  decimals: "Fractions and Decimals",
  of: "Fraction Chains with Of",
  roots: "Square Roots and Surds",
  indices: "Laws of Indices",
  equations: "Exponential Equations",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Surds, Indices and Simplification",
  order: [T.brackets, T.decimals, T.of, T.roots, T.indices, T.equations],
  byPrefix: {
    [T.brackets]: [
      // order of operations
      "09a07328", "36132991", "f860b6fd", "08801513",
      // brackets inside out
      "1501904e", "1a97b76f", "222fb96c", "62749ad7", "686fb280", "803e7eb5",
      // the bar and a whole-number "of"
      "ee327958", "810dd083",
    ],
    [T.decimals]: [
      // mixed numbers and decimal equivalents
      "05f9ca5e", "74fd4400", "bc0af589", "c2663c92", "c2a39fbc", "c331b0b2", "8f47e560", "9b77d724",
      // multiplying and dividing decimals
      "1faa3e4c", "6f5aaacb", "7191171f", "71f8068c", "8c1f56d9", "d6440ea1", "e4d67b69",
      // missing number
      "a5136f50",
    ],
    [T.of]: [
      // fraction BODMAS step by step
      "3e371232", "738d25fb",
      // "of" before division
      "18c4c0aa", "0851f1ec", "91e50848", "8e2ffed3",
      // the two-part fraction chain
      "0cc60ac3", "0e26fb2e", "0f104c82", "6f3bb5ad", "79e2e5b0", "7c51245d", "b8e75949", "d6949a3e",
      "d8890eee", "e6e0c352",
    ],
    [T.roots]: [
      // perfect squares, cubes and fourth powers
      "22dab04f", "589faead", "59786b26", "d25fd025", "008f3e2d",
      // roots of products and quotients
      "6061e457", "8bfeef70", "66b2d96a",
      // nested roots
      "043bc2fe", "4012babc",
      // surds
      "902649e4", "c46efb7c", "e6bf1146",
    ],
    [T.indices]: [
      // the laws
      "668d8ba9", "f9045f43", "94515487", "4ef325fd",
      // one base
      "0642babb", "1775691b", "55e89d65", "7bb2a712", "7ca6f2cb", "a67a3e78",
      // the smallest power taken out
      "cb92c785",
    ],
    [T.equations]: [
      // reciprocal bases
      "04151020", "3204a70b", "69104fb2", "7cb184c3", "c98ddd65", "d45f6830", "f56be36a", "c4e9de73",
      // a^x minus a^(x-1)
      "743a5600", "8035715a", "828f68ce", "8f8292b8", "a05154a9", "fd85e232",
      // equal powers of one base
      "1fd5c413",
    ],
  },
  expected: {
    [T.brackets]: 12,
    [T.decimals]: 16,
    [T.of]: 16,
    [T.roots]: 13,
    [T.indices]: 11,
    [T.equations]: 15,
  },
  total: 83,
};

export default plan;
