/**
 * Reshape plan: RRB NTPC Undergraduate "Triangles" (8 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 stems and solutions (2026-12-22). The ingest filed them under five subtopics of one to
 * four rows each, far too few for a page apiece, so the chapter is one page, taught in order: the
 * 180° angle sum (ratios and equations), then isosceles triangles, the exterior angle and which side
 * faces the largest angle, then right triangles (Pythagoras, its converse, the altitude found from
 * the area), then the centroid and the equilateral triangle's lengths. Every key checks.
 *
 * Never featured: e4ac92a5 (flawed as printed, its solution opens with a Note: the data fix PR as the
 * longest side but not the order of the other two).
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row on the one page, whatever its
 * old subtopic (Angles of a Triangle, Triangle Inequalities, Pythagoras Theorem and its Converse,
 * The Altitude to the Hypotenuse, Centres of a Triangle -> properties).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  properties: "Properties of a Triangle",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Triangles",
  order: [T.properties],
  byPrefix: {
    [T.properties]: [
      "35bd2c05", "8c66d5bd",
      "58f25b80", "737234fa", "e4ac92a5",
      "5bcf482d", "91352c3f",
      "cebe5718",
    ],
  },
  expected: {
    [T.properties]: 8,
  },
  total: 8,
};

export default plan;
