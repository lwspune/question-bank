/**
 * Reshape plan: RRB NTPC Undergraduate "Direction and Distance" (32 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 32 stems and solutions (2026-12-22) and solved every key (the 29 routes traced by a script
 * as well as by hand): all stand, and no row opens with a Note. The ingest filed them under
 * "Distance from the Start" (29) and "Direction Sense" (3). Cut here by the method that solves the row:
 * five-leg routes with four turns the same way, where legs two and four alone decide the answer; and
 * longer routes with at least one opposite turn, traced by facing or by direction totals, together
 * with the three town-position rows, which use the same grid with diagonal directions.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 32 rows in this chapter (one a shift),
 * the same as the dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  start: "Distance from the Start",
  mixed: "Mixed Turns and Positions",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Direction and Distance",
  order: [T.start, T.mixed],
  byPrefix: {
    [T.start]: [
      // four right turns
      "000802c7", "17601da1", "1d2e8ce3", "246ab476", "71c6cf82", "b7f3d3e3", "c7e0a687", "d01fe7ed",
      "db2ffe4f",
      // four left turns
      "251cb936", "53c5b6f2", "54dd7930", "5c6ecc85", "5db71db8", "66676947", "75670e37", "7f3729d1",
      "8e95cd1f",
    ],
    [T.mixed]: [
      // seven legs, one or more opposite turns, Point A to Point P
      "07a6715b", "1eb38d03", "214ffedf", "871c2d5e", "cd4b4258", "da0c7990", "f419ba67",
      // long routes, Point Y to Point Z, settled by direction totals
      "4de8dc6f", "9436f9f0", "98dfa014", "bc79941e",
      // position of one town from another
      "757cd9ad", "9fde3040", "fe44b371",
    ],
  },
  expected: {
    [T.start]: 18,
    [T.mixed]: 14,
  },
  total: 32,
};

export default plan;
