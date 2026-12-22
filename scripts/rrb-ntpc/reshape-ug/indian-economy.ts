/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Economics "Indian Economy" (18 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 18 rows (2026-12-22). The ingest's four subtopics hold 4, 6, 4 and 4 rows, too few for a
 * page each, so they are cut into two teaching pages: planning and the development path with foreign
 * trade (the Five Year Plans and the International Trade rows together, 10), and farm policy (both
 * agriculture subtopics, 8). No row opens with a Note. Never featured: c1967385 (its key option says
 * "1.4 billion people", today's population, not that of 2000) and ed438bfe (its launch year rests on
 * the July-to-June agricultural year).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 18 rows in this chapter, the same as
 * the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  planning: "Planning and Foreign Trade",
  agriculture: "Green Revolution and Farm Schemes",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Economics",
  chapter: "Indian Economy",
  order: [T.planning, T.agriculture],
  byPrefix: {
    [T.planning]: [
      // was Five Year Plans and Indian Planning
      "0caf88d7", "650f3b4c", "8cedbba6", "cba6fe9b",
      // was International Trade and Finance
      "0b36e685", "494f5a9a", "6f75ae1c", "cfb01d1f", "d10fe01f", "ee8b25a8",
    ],
    [T.agriculture]: [
      // was Green Revolution and Farm Schemes
      "20fce6c2", "7936b324", "c1967385", "ed438bfe",
      // was Government Schemes — Agriculture and Livestock
      "05f9928c", "516ac0e3", "688a6e2d", "ef2ab89f",
    ],
  },
  expected: {
    [T.planning]: 10,
    [T.agriculture]: 8,
  },
  total: 18,
};

export default plan;
