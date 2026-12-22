/**
 * Reshape plan: SSC CHSL Tier I Static GK "Science, Space and Environment Facts" (9 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 9 stems and solutions (2026-12-22) and checked every key. The move filed them under two
 * subtopics (protected areas 5, ISRO and space 4). Neither half reaches a page's worth of rows, and both
 * are the same recall (pair a name with its place or its agency), so the chapter is one page under a new
 * name: first the reserves, sanctuaries and grasslands with their states, then the launch vehicles and
 * the missions. No row is flawed as printed and no key is disputed (bb2a7669: the solution dates the
 * Ramsar listing to 2020, the year it was announced; the designation is dated 2 December 2019, see the
 * report).
 *
 * PRIVATE rows: the CHSL transcripts file exactly 9 rows in this chapter (eight shifts, two rows in
 * 25 Nov 2025 Shift 3), and the dump holds all 9 as PUBLIC, so the chapter has no PRIVATE row.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  page: "Protected Areas and Space Missions",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Science, Space and Environment Facts",
  subject: "Static GK",
  order: [T.page],
  byPrefix: {
    [T.page]: [
      "9be6ee78", "fc8754e2",
      "bb2a7669", "d9d8b82c", "0114e5dd",
      "1123efd4", "87128c15",
      "83a80815", "5e356e0c",
    ],
  },
  expected: {
    [T.page]: 9,
  },
  total: 9,
};

export default plan;
