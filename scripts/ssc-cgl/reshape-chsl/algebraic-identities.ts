/**
 * Reshape plan: SSC CHSL Tier I "Algebraic Identities and Simplification" (16 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 16 stems and solutions (2026-12-22) and solved every key by hand: all 16 keys stand, and
 * no row is flawed as printed. Every row is from the 2025 shifts (10 of the 15). The chapter has no
 * PRIVATE rows: the CHSL transcripts file exactly 16 rows here, and no held question is among them.
 * The ingest used five subtopics, three of them with one or two rows. The cut is two pages in
 * teaching order: first every identity built on a square (a sum or difference with a product, the
 * gap between the two squares, the difference of squares up to fourth powers, and the x minus 1/x
 * ladder), then cubes and three-letter expressions, which lean on the squares page to find the
 * product (ab, or ab + bc + ca) before they can start.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  squares: "Squares of a Binomial",
  cubes: "Cubes and Three Variables",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Algebraic Identities and Simplification",
  subject: "Quantitative Aptitude",
  order: [T.squares, T.cubes],
  byPrefix: {
    [T.squares]: [
      "546f98d5", "61459ada", "f7a6daec",
      "2ac547ac", "aae3a8c3",
      "40ef2ce3", "fa19a8e7", "db7992f5", "2e58079a",
      "d2a0641f",
    ],
    [T.cubes]: [
      "c59df992", "d0d8b678", "b5490db4", "af23ef96",
      "f70fc7c7", "bd3fb4ac",
    ],
  },
  expected: {
    [T.squares]: 10,
    [T.cubes]: 6,
  },
  total: 16,
};

export default plan;
