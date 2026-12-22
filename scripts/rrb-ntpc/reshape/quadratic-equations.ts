/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Quadratic Equations" (22 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 22 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note. The ingest filed the rows under seven subtopics, four of them five rows or
 * fewer and two of them one row each. Cut here into two pages by the method that solves the row:
 * - Solving and Forming Quadratic Equations: what makes an equation quadratic, roots by factorising
 *   or by a substitution, the sum and product of the roots (forming an equation, symmetric
 *   expressions), and common roots (factorise and test, or proportional coefficients). The common
 *   roots rows need only factorising and the sum and product, so they fold in here.
 * - Discriminant and Extreme Values: the discriminant and the nature of the roots, when a quadratic
 *   keeps one sign for every x, and its greatest or least value. The max/min rows (4) fold in with
 *   the discriminant rows (4): both read the same number, \(4ac - b^2\), over \(4a\).
 * No PRIVATE row is known (the dump's 22 rows equal the manifest's count); if the dry run names
 * one, file it by its old subtopic: Solving and Forming Quadratic Equations, Symmetric Functions of
 * the Roots, Common Roots, Word Problems and Applications and Equations Reducible to Quadratics to
 * Solving and Forming Quadratic Equations; Nature of Roots and Discriminant and Maximum and Minimum
 * of Quadratic Expressions to Discriminant and Extreme Values.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  solve: "Solving and Forming Quadratic Equations",
  disc: "Discriminant and Extreme Values",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Quadratic Equations",
  order: [T.solve, T.disc],
  byPrefix: {
    [T.solve]: [
      "08bd5f7f", "688cf037", "7d451bac", "41bf26b2", "3f3068cb", "8fb12b23", "db783e1e", "31de6b33",
      "8e667e04", "322eff03", "835d567d", "b3402cf4", "d917d383", "fb0695b0",
    ],
    [T.disc]: [
      "18955cd2", "8d2f3c2d", "f235d47e", "3bca0c33", "09e25677", "234be7b7", "3d4aae34", "5a86f8d1",
    ],
  },
  expected: {
    [T.solve]: 14,
    [T.disc]: 8,
  },
  total: 22,
};

export default plan;
