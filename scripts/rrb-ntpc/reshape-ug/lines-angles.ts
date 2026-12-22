/**
 * Reshape plan: RRB NTPC Undergraduate "Lines, Angles and Polygons" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 stems and solutions (2026-12-22). The ingest filed them under three subtopics: eight
 * under Regular Polygons, one under Interior and Exterior Angles of Polygons and one under Lines,
 * Angles and Parallels. Ten rows make one page, cut in teaching order inside the page: angle pairs at
 * lines (the one complementary-angles row), the angle sum and diagonals of any polygon, the number of
 * sides of a regular polygon from one angle, and last the triangles a regular polygon makes at its
 * centre (area from the apothem, the hexagon's area, a side from the circumradius). Every key checks;
 * none disputed.
 *
 * Never featured: ee377701 (its Note says the tentative key was wrong; the stored key is the right
 * one) and a79a6541 (its answer 5 follows from the area, but a regular pentagon of side 11 cm sits
 * about 7.6 cm from its centre, not 9 cm, so no regular polygon fits all the printed numbers; it
 * carries no Note).
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Lines, Angles and Parallels, Interior and Exterior Angles of Polygons, Regular Polygons -> polygons
 * (the one page).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  polygons: "Angle Sums and Regular Polygons",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Lines, Angles and Polygons",
  order: [T.polygons],
  byPrefix: {
    [T.polygons]: [
      "cda87685",
      "79ac7b9c", "e0878ca2",
      "100bd253", "41e3ad05", "71982775",
      "a79a6541", "b850d2ce", "b8d6cedf", "ee377701",
    ],
  },
  expected: {
    [T.polygons]: 10,
  },
  total: 10,
};

export default plan;
