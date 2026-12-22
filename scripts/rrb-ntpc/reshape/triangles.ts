/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Triangles" (6 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 6 stems and solutions (2026-12-22) and re-solved every key: all agree, none opens with a
 * Note, none carries a figure. The ingest filed them under five subtopics (Angles of a Triangle 1,
 * Centres of a Triangle 1, Congruent Triangles 1, Similar Triangles 2, Ratio of Areas of Triangles 1).
 * Six rows make two pages, cut by what the row needs: angles inside a triangle (the angle sum with a
 * ratio, and the angle at the incentre), then matching corners (congruence, and the scale factor of
 * similar triangles with its square for areas). Both pages sit below the usual eight rows; the
 * chapter has only six, and the two methods do not share a page.
 * No PRIVATE row is known (the dump's 6 rows equal the manifest's count). If the dry run names one,
 * file Angles of a Triangle and Centres of a Triangle on the angles page, and Congruent Triangles,
 * Similar Triangles and Ratio of Areas of Triangles on the similar page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  angles: "Angles of a Triangle",
  similar: "Congruent and Similar Triangles",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Triangles",
  order: [T.angles, T.similar],
  byPrefix: {
    [T.angles]: ["9887a87d", "9f37f360"],
    [T.similar]: ["2cb21b6b", "d3431c32", "8d9d2f74", "d667ddd1"],
  },
  expected: {
    [T.angles]: 2,
    [T.similar]: 4,
  },
  total: 6,
};

export default plan;
