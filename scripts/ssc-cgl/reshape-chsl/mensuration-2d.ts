/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Mensuration 2D" (22 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 22 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed the
 * rows under six subtopics, four of them with 1 to 4 rows (Sector Area 1, Arc Length 1, Areas of
 * Triangles 2, Circumference and Rings 3). Twenty-two rows make two pages, cut by the shape's edge:
 * every straight-edged figure on one page (rectangles, squares, the trapezium, tiling, and the two
 * triangle rows, joined by the quadrilateral that splits into two triangles), and every round one on
 * the other (sectors, arcs, rings and paths, and the circle drawn in or around a square, rectangle or
 * triangle; the incircle row uses Heron, which the first page teaches).
 * No row opens with a Note. 77dcf177 is inconsistent as printed (its two areas give outer radii
 * 18.49 and 18.53); it stays on the circles page but is never featured.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  polygons: "Triangles and Quadrilaterals",
  circles: "Circles, Sectors and Inscribed Figures",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Mensuration 2D",
  subject: "Quantitative Aptitude",
  order: [T.polygons, T.circles],
  byPrefix: {
    [T.polygons]: [
      // rectangles: perimeter, ratio, diagonal
      "d76792f3", "f3d042a6", "0a8988bd", "7ff2a667", "a5d74c19",
      // the square's diagonal and the trapezium
      "c17c5611", "0e2af64c",
      // triangles, and a quadrilateral split into two
      "e5a8aa8b", "78b2d054", "5ff4c49e",
      // tiles and panels
      "94942286", "9f4eab9e", "d4e58733",
    ],
    [T.circles]: [
      // sectors and arcs
      "6109b578", "91a27c65",
      // rings and paths
      "3380187e", "77dcf177", "d820dead",
      // figures inside and around a circle
      "0bb23199", "7f9df1c0", "622095f7", "b93837b5",
    ],
  },
  expected: {
    [T.polygons]: 13,
    [T.circles]: 9,
  },
  total: 22,
};

export default plan;
