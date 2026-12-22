/**
 * Reshape plan: RRB NTPC Undergraduate "Quadrilaterals" (18 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 18 stems and solutions (2026-12-22). The ingest filed them under four subtopics of three
 * to six rows each, too few for a page apiece, so they are cut into two pages by what the solver
 * works with: angles and sides (the angle sum of 360°, the parallelogram's angle and side rules,
 * which measurements fix a quadrilateral, the square's diagonal at 45°, and a parallelogram split
 * by a diagonal into two right triangles), then diagonal lengths (the rhombus's half-diagonals and
 * side by Pythagoras, its area as half the product of the diagonals, and the trapezium's segment
 * joining the midpoints of the diagonals). Every key checks; none disputed.
 *
 * Never featured: 03c9e2c3, 1af5f914, af5d69f2 and 2cab6b01. Their EF answer is right, but the four
 * printed side lengths cannot form a trapezium (the first three say so in a note; 2cab6b01 does not).
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Properties of Quadrilaterals, Parallelograms -> properties; Rhombus and Kite, Trapeziums -> diagonals.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  properties: "Properties of Quadrilaterals",
  diagonals: "Rhombus and Trapezium Diagonals",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Quadrilaterals",
  order: [T.properties, T.diagonals],
  byPrefix: {
    [T.properties]: [
      "40439f9b",
      "01dabf01", "2c407232", "e560c954", "284d24a8",
      "3c3f6bdf", "4b2e46fb",
    ],
    [T.diagonals]: [
      "35dac695", "9f5930d7", "a97af8cc",
      "33d244c0", "5d3ac47a",
      "03c9e2c3", "1af5f914", "2cab6b01", "72766c1b", "a7185abb", "af5d69f2",
    ],
  },
  expected: {
    [T.properties]: 7,
    [T.diagonals]: 11,
  },
  total: 18,
};

export default plan;
