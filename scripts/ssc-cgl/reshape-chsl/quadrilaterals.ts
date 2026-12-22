/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Quadrilaterals" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 stems and solutions (2026-12-22) and solved every key by hand: all five keys stand and no
 * row opens with a Note. The ingest filed them under four subtopics of one or two rows each, far too few
 * for a page apiece, so the chapter is one page, in teaching order: the angle sum first, then the
 * parallelogram and its special case the rhombus, then the trapezium (its diagonals, and the circle drawn
 * inside it). One row is flawed as printed with no Note: in 83c4602c one of the two roots (x = 5) makes
 * AO and OC both zero, so only x = 6 is a real trapezium; the key 61 follows the stem's "two values" and
 * stands, but the row is not featured. The transcripts name no other row of this chapter, so no PRIVATE
 * row is known; the main session's dry run will say if one exists.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  properties: "Properties of Quadrilaterals",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Quadrilaterals",
  subject: "Quantitative Aptitude",
  order: [T.properties],
  byPrefix: {
    [T.properties]: [
      // the angle sum, with the remaining angles in a ratio
      "12fc79a1",
      // parallelogram area and height; a parallelogram with perpendicular diagonals (a rhombus)
      "5095cca0", "1db54c69",
      // trapezium diagonals in the same ratio; a trapezium around a circle
      "83c4602c", "1742daff",
    ],
  },
  expected: {
    [T.properties]: 5,
  },
  total: 5,
};

export default plan;
