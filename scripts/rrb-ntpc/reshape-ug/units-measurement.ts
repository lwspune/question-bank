/**
 * Reshape plan: RRB NTPC Undergraduate CBT 1 Physics "Units, Measurement and Dimensions" (12 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 PUBLIC rows (2026-12-22, draft agent). All twelve sit under one subtopic already and all
 * share one method (name the quantity, then build its unit or dimensions from the base set), so the
 * chapter stays one page under its current name. Keys all check out; no row is held back from featuring.
 * The PUBLIC dump shows no PRIVATE rows; any PRIVATE row of this chapter belongs on this one page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  units: "Units and Dimensions",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Units, Measurement and Dimensions",
  order: [T.units],
  byPrefix: {
    [T.units]: [
      "04c7e30b", "1f9b8233", "34df3092", "44f36140", "7ec822a6", "90d6a116",
      "b081e5f4", "ba617f44", "bcf360a6", "db31707d", "e6c9e553", "ed72c3c1",
    ],
  },
  expected: {
    [T.units]: 12,
  },
  total: 12,
};

export default plan;
