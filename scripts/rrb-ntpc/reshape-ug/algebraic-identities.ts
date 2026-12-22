/**
 * Reshape plan: RRB NTPC Undergraduate "Algebraic Identities and Simplification" (34 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 34 stems and solutions (2026-12-22) and solved every key: all 34 agree. The bank holds two
 * question shapes only. Sixteen give the sum and product of two numbers and ask their difference
 * (one identity, (a - b)^2 = (a + b)^2 - 4ab). Sixteen ask a^3 + b^3 + c^3 with a + b + c = 0, and two
 * more are the long cube fractions that cancel by a factor form (one three-cube, one a^3 - b^3). Cut
 * into two pages: the square identities, then the cube identities (the single "Cubes of a Binomial"
 * row folds into the cube page, whose method it uses). No row is flawed as printed.
 * The dump lists PUBLIC rows only; any PRIVATE row the dry run names goes to the page of its old
 * subtopic (Squares of a Binomial to Squares of a Binomial; The Cube Identity and a + b + c = 0 and
 * Cubes of a Binomial to Cube Identities).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  squares: "Squares of a Binomial",
  cubes: "Cube Identities",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Algebraic Identities and Simplification",
  order: [T.squares, T.cubes],
  byPrefix: {
    [T.squares]: [
      // sum 40 or more: the identity route
      "7465a619", "f7a110fd", "16b6708f", "589c8a43", "931a77be", "10be477a",
      // sum under 40: test the options by rebuilding the two numbers
      "6746487e", "7d4c88e1", "f52626e5", "1e3b82e4", "4cb0e3a5", "d208c71c", "bcb24539", "fe9324f3",
      "91cfa62f", "2e77bbb5",
    ],
    [T.cubes]: [
      // a^3 - b^3 over a^2 + ab + b^2
      "69049a20",
      // the three-cube factor form
      "23e639e2",
      // a + b + c = 0, so the sum of cubes is 3abc
      "0c8e68e2", "0caf5e5c", "0dd1605e", "26a276d8", "416c2f80", "575edd99", "5f2af901", "7b4ac014",
      "b1a5977d", "d5818ad7", "d7be521a", "daf6d5df", "e82f1861", "f8807d49", "f8b002cd", "f98bef91",
    ],
  },
  expected: {
    [T.squares]: 16,
    [T.cubes]: 18,
  },
  total: 34,
};

export default plan;
