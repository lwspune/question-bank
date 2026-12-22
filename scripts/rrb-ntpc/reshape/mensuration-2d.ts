/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Mensuration 2D" (14 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 14 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note, and none is ambiguous as printed. The ingest filed the rows under six
 * subtopics of 2 or 3 rows each, too thin for a page, so the chapter is cut into two pages by the
 * kind of figure: straight-edged figures first (rectangles, triangles by base and height and by
 * Heron's formula, then the regular hexagon, which is six equilateral triangles and so needs the
 * triangle work first, with the three "square and hexagon share a perimeter" rows), then the circle
 * (circumference and area, then the arc and the sector as fractions of them).
 * Moves: the two rectangle rows, the three triangle rows and the three equal-perimeter rows join
 * one page; the circumference, arc and sector rows join the other.
 * Never featured: none excluded (no flawed or disputed row).
 * PRIVATE rows: the Graduate transcripts file exactly 14 rows in this chapter (10 shifts), all PUBLIC.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  polygons: "Rectangles, Triangles and Regular Hexagons",
  circles: "Circles, Arcs and Sectors",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Mensuration 2D",
  order: [T.polygons, T.circles],
  byPrefix: {
    [T.polygons]: ["1571181f", "8407fa8a", "6670c8d7", "ab858f73", "ba327ee4", "ad698db2", "afad66af", "d394245f"],
    [T.circles]: ["8a3cc6c4", "e8ea29e4", "1a0828ac", "fc05ef0c", "6d2b89f0", "e9338850"],
  },
  expected: {
    [T.polygons]: 8,
    [T.circles]: 6,
  },
  total: 14,
};

export default plan;
