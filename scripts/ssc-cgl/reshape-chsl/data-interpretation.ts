/**
 * Reshape plan: SSC CHSL Tier I "Data Interpretation" (27 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 27 stems and solutions (2026-12-22), solved every key and viewed the charts of the rows
 * featured or read off a picture. Every row is from the 2024 shifts. The ingest filed them by chart
 * type and by work in a mix of eight subtopics, most with two to six rows. A bar graph and a table ask
 * for the same arithmetic, so the cut is by the work, in three pages: reading the data (totals,
 * differences, trends, rows meeting a condition, ratios read off a chart, averages); percentages
 * (one value as a percent of another, aggregate marks, percentage change and applying it); and
 * shares of a total (pie charts, degrees, comparing two charts' shares, a share inside a share).
 * Never featured: the eight rows whose solution opens with a Note (102aa7a1, 2b0be1a8, 30a0bc83,
 * 8cd43665, 9c1d0944, a9760354, e805b621, fdc23b53: stems cut off or washed out in SSC's print), and
 * 585c7f80 (its stem stops at "with respect to the total" with no Note; the meaning is clear).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  reading: "Reading Tables and Graphs",
  percent: "Percentages and Percentage Change",
  shares: "Pie Charts and Shares of a Total",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Data Interpretation",
  subject: "Quantitative Aptitude",
  order: [T.reading, T.percent, T.shares],
  byPrefix: {
    [T.reading]: [
      "b0406fbe", "2eb6ee4f", "40882886", "fdc23b53",
      "fced10d9", "e805b621", "cebf3fc3", "69874d35",
      "675c41b2", "ec0e37c1",
      // PRIVATE
      "674cead3", "6ab717bc",
    ],
    [T.percent]: [
      "c6a326c9", "585c7f80", "9c1d0944",
      "a64528ae", "702c6aeb", "bf593e89",
      "0a69b9e4", "102aa7a1", "053acc51",
      // PRIVATE
      "23960c63",
    ],
    [T.shares]: [
      "0d8b036a", "a9760354",
      "8828214f", "2b0be1a8",
      "25885259", "c453d83b", "30a0bc83", "8cd43665",
      // PRIVATE rows, filed by their old subtopic
      "0dd516b6", "1fe29dba", "60549efb", "c0b63b45", "e631a6c1",
    ],
  },
  expected: {
    [T.reading]: 10,
    [T.percent]: 9,
    [T.shares]: 8,
  },
  total: 27,
};

export default plan;
