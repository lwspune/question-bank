/**
 * Reshape plan: RRB NTPC Undergraduate Mathematics "Mensuration 2D" (19 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 19 stems and solutions (2026-12-22) and re-solved every key by hand: every key agrees
 * and no row opens with a Note. The ingest filed them under six subtopics, three of them a single
 * row. Cut here into two pages in teaching order: straight-sided four-sided figures first (rectangle,
 * square and its diagonal, parallelogram, trapezium, areas from a diagonal), then triangles and
 * circles, which reuse the rectangle and square perimeters (the re-bent string) and Pythagoras (the
 * circumcircle of a right triangle). Folded in: f415f749 (square inside a square) and ba0828e8
 * (octagon cut into rectangles) on the first page, since both turn on side = diagonal over root 2;
 * 5c5a8a1c (string re-bent) on the second, since it starts from a circumference.
 * Never featured: ba0828e8. As printed, "the largest rectangle" cut from a regular octagon of side
 * 4 is the central square of side 4 + 2 root 2 (area 24 + 16 root 2, about 46.6), not the middle
 * strip of area 16 + 16 root 2 (about 38.6) the key assumes; read literally the leftover is
 * 8 + 8 root 2, which is no option. The key 16 is the intended (strip) reading.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 19 Mensuration 2D rows, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  quads: "Rectangles, Squares and Other Quadrilaterals",
  tricircle: "Triangles and Circles",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Mensuration 2D",
  order: [T.quads, T.tricircle],
  byPrefix: {
    [T.quads]: [
      // rectangle perimeter and a path round it
      "2a42ab74", "189be770",
      // side and diagonal of a square
      "f415f749", "ba0828e8",
      // parallelogram and trapezium
      "153c13fb", "aba44116",
      // area from a diagonal: any quadrilateral, perpendicular diagonals, rhombus
      "7e075154", "af82a17a", "d2901ea5",
    ],
    [T.tricircle]: [
      // half base times height
      "bcb79bd0", "427cd24b", "ccd2152a",
      // three sides: Heron, and the equilateral triangle
      "99cb7757", "9ecffbed", "5950e508",
      // circumference and area of a circle
      "648c80c4", "8d0232df",
      // rings, circumcircles and a re-bent string
      "b3bbd564", "5c5a8a1c",
    ],
  },
  expected: {
    [T.quads]: 9,
    [T.tricircle]: 10,
  },
  total: 19,
};

export default plan;
