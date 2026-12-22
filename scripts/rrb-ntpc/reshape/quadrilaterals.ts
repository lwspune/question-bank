/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Quadrilaterals" (8 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note and none carries a figure. The ingest filed the rows under six subtopics of
 * one or two rows each (Cyclic Quadrilaterals 2, Rhombus and Kite 2, Properties of Quadrilaterals 1,
 * General Quadrilaterals and their Diagonals 1, Parallelograms 1, Trapeziums 1), far too few for a
 * page apiece, so all eight share one page, taught in order: the 360° angle sum (and the angle
 * between two bisectors), parallel sides from co-interior angles (trapezium and parallelogram), the
 * diagonals of the rectangle, rhombus and square, then the cyclic quadrilateral.
 * No PRIVATE row is known (the dump's 8 rows equal the manifest's count); if the dry run names one,
 * it goes on this page whatever its old subtopic, since the chapter has only one page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  properties: "Properties of Quadrilaterals",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Quadrilaterals",
  order: [T.properties],
  byPrefix: {
    [T.properties]: [
      // angle sum and the angle between two bisectors
      "750faa79",
      // parallel sides: angles in a ratio, the parallelogram tests
      "f7d4f39f", "e2a36439",
      // diagonals of the square and the rhombus
      "40136cde", "64063b08", "f615bd77",
      // cyclic quadrilateral
      "2ac20fbf", "5aae0e7d",
    ],
  },
  expected: {
    [T.properties]: 8,
  },
  total: 8,
};

export default plan;
