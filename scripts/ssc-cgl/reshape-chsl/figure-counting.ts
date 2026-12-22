/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Figure Counting" (20 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 20 stems, solutions and figures (2026-12-22) and checked every key by hand; every key
 * stands. The ingest's two subtopics already split by method (triangles; everything else), but the
 * second holds no square at all: four rows ask for rectangles and one for quadrilaterals, so it is
 * renamed to say so. Five rows is under the usual 8, but rectangles are counted by choosing lines,
 * a method the triangle page never uses, so it stays its own page. Never featured: e584778c (its
 * Note says SSC's provisional key gives 11 where the figure holds 12).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  triangles: "Counting Triangles",
  rectangles: "Counting Rectangles and Quadrilaterals",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Figure Counting",
  subject: "Reasoning",
  order: [T.triangles, T.rectangles],
  byPrefix: {
    [T.triangles]: [
      "ae5fe488", "93fa9103", "29ccd35d", "1e5c2c9d",
      "129591ed", "13f59d7e", "191e2af9", "304f80a9", "788dff14", "894b2b86", "df89d326", "e5d81fb7",
      "01bb4b83", "24d33e97", "38742efb",
    ],
    [T.rectangles]: ["27d1e5e8", "52f24ac4", "1499e27b", "e1474669", "e584778c"],
  },
  expected: { [T.triangles]: 15, [T.rectangles]: 5 },
  total: 20,
};

export default plan;
