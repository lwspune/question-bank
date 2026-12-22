/**
 * Reshape plan: RRB NTPC Undergraduate Computer Knowledge "MS Office" (5 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 stems and solutions (2026-12-22) and checked every key: all 5 stand, and no row
 * carries a Note. The ingest filed them under MS Word (4) and MS Excel (1). Five rows are far
 * below a page's worth, and all five use one move (match a file type or a key to its job), so the
 * chapter is ONE page. No PRIVATE row of this chapter was visible offline; the main session's dry
 * run will name any (file it here: both old subtopics fold into this page).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = { office: "MS Word and MS Excel" } as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Computer Knowledge",
  chapter: "MS Office",
  order: [T.office],
  byPrefix: {
    [T.office]: ["2cb0151d", "45bb92c6", "87c49396", "94b55fc8", "bcbd0fe4"],
  },
  expected: { [T.office]: 5 },
  total: 5,
};

export default plan;
