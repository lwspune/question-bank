/**
 * Reshape plan: RRB NTPC Undergraduate Static GK "Science, Space and Environment Facts" (5 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 stems and solutions (2026-12-22) and checked every key; all agree with the stored key.
 * The ingest filed all 5 under "National Parks, Wildlife and Environment", and that name still covers
 * every row (three environment agreements, two wildlife-project and protected-area rows), so the one
 * page keeps it. No row opens with a Note.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 5 rows under this chapter, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  environment: "National Parks, Wildlife and Environment",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Static GK",
  chapter: "Science, Space and Environment Facts",
  order: [T.environment],
  byPrefix: {
    [T.environment]: ["137ff179", "48027c90", "4b86e5c4", "7f082ded", "df132aa6"],
  },
  expected: {
    [T.environment]: 5,
  },
  total: 5,
};

export default plan;
