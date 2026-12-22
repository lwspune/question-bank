/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Heights and Distances" (6 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 6 stems and solutions (2026-12-22) and re-solved every key by hand: all agree, no row
 * opens with a Note and none carries a figure. The ingest filed all six under One Line of Sight,
 * and that name still fits: every row is one right triangle with one angle (30°, 45° or 60°). Two
 * give the ground distance and ask the height (tan), four have a ladder or string as the slant side
 * (sin or cos), one of those giving the angle with the WALL. Six rows is below the usual eight, but
 * they share one method, so the chapter is one page.
 * No PRIVATE row is known (the dump's 6 rows equal the manifest's count); if the dry run names one,
 * file it on this page (One Line of Sight is the chapter's only subtopic).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sight: "One Line of Sight",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Heights and Distances",
  order: [T.sight],
  byPrefix: {
    [T.sight]: ["086f2d4c", "4df8b413", "8109d375", "861d0ad6", "9275fc00", "c9469db1"],
  },
  expected: {
    [T.sight]: 6,
  },
  total: 6,
};

export default plan;
