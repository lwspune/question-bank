/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Reasoning "Direction and Distance" (24 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 24 stems and solutions (2026-12-22) and re-solved every key on an x-y grid: all 24
 * stand, and no row is flawed. One row from each of the 24 Graduate shifts of March 2026; 12 EASY,
 * 12 MODERATE. The ingest filed every row under one subtopic, "Distance from the Start". Every row
 * is a route of 90-degree turns that ends on a straight line through the start (none needs
 * Pythagoras), so the cut is by the route, not the question: the 9 routes that mix left and right
 * turns need the full method (the turn table, then the position after every leg) and keep the old
 * name; the 15 routes where every turn goes the same way (all left or all right) have a faster
 * route, the odd legs on one line and the even legs on the other, and get their own page, "Same-Turn
 * Routes". PRIVATE rows: the Graduate transcripts file exactly 24 rows in this chapter, all PUBLIC.
 * Never featured: none needed (every row is sound).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  start: "Distance from the Start",
  spiral: "Same-Turn Routes",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  chapter: "Direction and Distance",
  subject: "Reasoning",
  order: [T.start, T.spiral],
  byPrefix: {
    [T.start]: [
      "36085954", "e0e45b55", "cf9e27ed", "d616d8df", "14b27e39", "9fb97f23",
      "c5fda659", "d40251a0", "e10ee8d5",
    ],
    [T.spiral]: [
      "01c687d6", "3e6f5d70", "0ea27d27", "1bf0dda6", "3e319950", "45d9d827",
      "53a617ac", "e68db5a6", "f2a6a699", "329c1cd9", "59a18b94", "856422a0",
      "87317f36", "ef4adc61", "f54767a2",
    ],
  },
  expected: {
    [T.start]: 9,
    [T.spiral]: 15,
  },
  total: 24,
};

export default plan;
