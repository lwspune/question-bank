/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Algebraic Identities and Simplification" (21 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 21 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees;
 * no row opens with a Note. The ingest filed the rows under seven subtopics, three of them one row
 * each. Cut here into three pages by the identity that solves the row: two-term squares and cubes
 * (the sum, difference and product of two numbers, the sum and difference of two squares, an
 * expanded cube); powers of x ± 1/x (square, cube, fifth and sixth powers, x + 1/x found from an
 * equation or a surd); and three-variable identities (the a³ + b³ + c³ − 3abc factorisation, the
 * a + b + c = 0 case, and one cyclic equality). e8ef6051 (x + 2/x and x − 2/x) moves from Reciprocal
 * Sums to the binomial page, because its method is the difference of two squares; 88ca3ea4 joins it
 * from Cubes of a Binomial; ee47c743 (Conditional Identities) joins the three-variable page.
 * No PRIVATE row is known (the dump's 21 rows equal the manifest's count); if the dry run names
 * one, file it by its old subtopic: Squares of a Binomial, Cubes of a Binomial and Reciprocal Sums
 * to the binomial page unless it is a power of x ± 1/x; Cubes and Higher Powers to the powers page;
 * The Cube Identity, Sums and Products of Three Variables and Conditional Identities to the
 * three-variable page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  binomial: "Squares and Cubes of a Binomial",
  powers: "Cubes and Higher Powers of x ± 1/x",
  three: "Identities in Three Variables",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Algebraic Identities and Simplification",
  order: [T.binomial, T.powers, T.three],
  byPrefix: {
    [T.binomial]: ["398ede61", "46e2252c", "5cf6c617", "2da7e0fc", "e8ef6051", "88ca3ea4"],
    [T.powers]: [
      "2e2530ac", "99d8b721", "6b1d41e4", "1138352f", "7c812aed", "f51c5263", "8b89bc87", "649008f3",
      "dce48806",
    ],
    [T.three]: ["2fbaf9f4", "90fc7615", "22438ec8", "9c2fb011", "e3e18aaa", "ee47c743"],
  },
  expected: {
    [T.binomial]: 6,
    [T.powers]: 9,
    [T.three]: 6,
  },
  total: 21,
};

export default plan;
