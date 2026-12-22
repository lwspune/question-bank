/**
 * Reshape plan: SSC CHSL Tier I "Surds, Indices and Simplification" (23 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 23 stems and solutions (2026-12-22) and solved every key by hand: all 23 keys stand, and no
 * row carries a Note. The ingest filed the rows under six subtopics, four of them with one or two rows.
 * CHSL has about a seventh of CGL's rows here, so the cut is two pages, in teaching order: first plain
 * arithmetic (BODMAS with "of" and brackets, then fractions, mixed numbers and a recurring decimal),
 * then surds (the laws of indices and comparing roots, simplifying and squaring surds, the two square
 * identities as shortcuts, rationalising). All six 2024 rows are on the first page; every row of the
 * second page is from the 2025 shifts.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  bodmas: "BODMAS, Fractions and Decimals",
  surds: "Surds and Indices",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Surds, Indices and Simplification",
  subject: "Quantitative Aptitude",
  order: [T.bodmas, T.surds],
  byPrefix: {
    [T.bodmas]: [
      // order of operations and "of"
      "193e95d0", "d77d1d13", "e58d3224",
      // brackets
      "9cf7cfad", "bc445e4f", "127a0f48",
      // fractions, mixed numbers, recurring decimals
      "15ede181", "39f3f1d5", "673ad4d0", "76d4a208",
    ],
    [T.surds]: [
      // laws of indices and comparing roots
      "0939c066", "0db90611", "d358a199",
      // simplifying and squaring surds
      "19a184df", "2b8734b5", "8ad73d22", "b0139390", "ca7bc8d2",
      // square identities as shortcuts
      "f3ed2576", "fe10aad8", "b9c27ada",
      // rationalising
      "5537b825", "6926faf0",
    ],
  },
  expected: {
    [T.bodmas]: 10,
    [T.surds]: 13,
  },
  total: 23,
};

export default plan;
