/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Geography "World and Human Geography" (12 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 12 rows (2026-12-22, notes wave). The ingest left seven subtopics, none over 3 rows, so the
 * chapter is one page: lines, routes and waterways first, then the natural regions and how they are
 * farmed, then how a population is measured, and last where people crowd and where numbers grow, which
 * uses the regions and the measures taught before it. Every key checked; none disputed, no row flawed.
 * Never featured: abf33c4c (its key rests on one website's regional density figures). The dump holds
 * 12 rows, the manifest's count; no PRIVATE row is known for this chapter.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  regions: "World Regions and Population",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Geography",
  chapter: "World and Human Geography",
  order: [T.regions],
  byPrefix: {
    [T.regions]: [
      // lines, routes and waterways
      "7f242106", "76819ca7", "f839460b",
      // natural regions and farming
      "e1dc4ddc", "938cf06f", "c5ba3bd1", "6e8bb95a",
      // measuring a population
      "4f681d5e", "ee3231c0",
      // where people crowd and grow
      "39e3176b", "abf33c4c", "85b1e985",
    ],
  },
  expected: {
    [T.regions]: 12,
  },
  total: 12,
};

export default plan;
