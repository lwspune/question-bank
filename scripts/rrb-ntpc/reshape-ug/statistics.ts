/**
 * Reshape plan: RRB NTPC Undergraduate "Statistics" (23 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 23 stems and solutions (2026-12-22); every key re-derived and agreed, no row flawed as
 * printed. The ingest filed them under four subtopics (Mode of Ungrouped Data 8, Median of Ungrouped
 * Data 4, Mean, Median and Mode of Ungrouped Data 5, Mean, Median and Mode of Grouped Data 6). Cut here
 * into two pages by what the student is handed:
 * a plain list of numbers (count for the mode, sort for the median, add for the mean: the two
 * plain-list mean rows 14294a8a and aef146b3 stay), and a frequency table (every value or class
 * carries a count: the sum of f times x over the sum of f, the missing frequency, and the grouped
 * median and mode formulas). a6731898, bb54c389 and cf7ec0b8 move to the table page: their values are
 * single numbers, but each is solved from its frequency column.
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Mode of Ungrouped Data, Median of Ungrouped Data -> list; Mean, Median and Mode of Ungrouped Data
 * -> list when it gives a plain list, tables when it gives a frequency column; Mean, Median and Mode
 * of Grouped Data -> tables.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  list: "Mean, Median and Mode of Ungrouped Data",
  tables: "Frequency Tables and Grouped Data",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Statistics",
  order: [T.list, T.tables],
  byPrefix: {
    [T.list]: [
      "08ba2dd1", "14835e60", "27328d49", "497a5163", "558aebb5", "6e867470", "88969827", "c9027b2a",
      "4d035564", "518c0ccb", "878eb6d0", "fa168e6f",
      "14294a8a", "aef146b3",
    ],
    [T.tables]: [
      "a6731898", "d7797969",
      "bb54c389", "cf7ec0b8",
      "3d3c8cbe", "6faf083c", "d653e14a",
      "7ff82aa9", "ef870d95",
    ],
  },
  expected: { [T.list]: 14, [T.tables]: 9 },
  total: 23,
};

export default plan;
