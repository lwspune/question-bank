/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Coordinate Geometry" (9 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 9 stems and solutions (2026-12-22) and solved every key by hand: all 9 keys stand, and no
 * row is flawed as printed. The chapter has no PRIVATE rows: the CHSL transcripts file exactly 9 rows
 * here (seven shifts), all of them in the dump. The ingest used three subtopics (Lines, Distance and
 * Area 3, Slope and Equation of a Line 5, Parallel and Perpendicular Lines 1). Nine rows make one
 * page, not three thin ones, so every row moves to the existing name "Lines, Distance and Area",
 * which already describes the whole set. Inside the page the concepts run in teaching order: slope
 * and intercepts read off an equation, then writing an equation, then two lines together (meeting
 * point, parallel), and last the lengths and areas, which use the intercepts and the line form.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  lines: "Lines, Distance and Area",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Coordinate Geometry",
  subject: "Quantitative Aptitude",
  order: [T.lines],
  byPrefix: {
    [T.lines]: [
      // slope and intercepts read off an equation
      "e732b41c", "b0a98b4b",
      // the equation from a point and a slope
      "4fbd8891", "e182a3bc",
      // two lines: meeting point, parallel
      "a6a774d2", "ac0a0234",
      // lengths and areas: intercept segment, point to line, a parallelogram
      "3a1129ef", "9d143898", "3ae1eb1a",
    ],
  },
  expected: {
    [T.lines]: 9,
  },
  total: 9,
};

export default plan;
