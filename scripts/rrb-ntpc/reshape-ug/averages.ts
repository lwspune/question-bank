/**
 * Reshape plan: RRB NTPC Undergraduate "Averages" (42 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 42 stems and solutions (2026-12-22). The ingest filed them under five subtopics, two of
 * them with three and four rows. Cut here into three pages by the method that solves the row:
 * sum and mean (average times count, the missing value, and numbers in equal steps, whose average is
 * the middle term: the three consecutive-number rows fold in here); changes in the average (every
 * value moved by the same amount, a member joining or leaving, one value changed or entered wrongly:
 * 2cf66bd3, 98b0aef2 and f4bfd808 move here from Sum and Mean because they test the shift rule);
 * and weighted and combined averages (groups, weights as percentages or a ratio, alligation for group
 * sizes). Every key checked; none disputed, no row flawed as printed.
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Sum and Mean, Averages of Consecutive Numbers -> sum; Members Joining and Leaving, Replacements
 * and Corrections -> change; Weighted and Combined Averages -> weighted.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  sum: "Sum and Mean",
  change: "Changes in the Average",
  weighted: "Weighted and Combined Averages",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Averages",
  order: [T.sum, T.change, T.weighted],
  byPrefix: {
    [T.sum]: [
      "00424082", "03df4d60", "323bf17d", "464dd323", "69e18b58", "8268de28", "a84ed9dc", "cdeb21e8",
      "f8450a17", "fdf779c0", "feed0d62", "cb6be833",
      "7524d3e6", "8dfe06e4", "e0529005",
    ],
    [T.change]: [
      "2cf66bd3", "98b0aef2", "f4bfd808",
      "376bde72", "611ef814", "8a84bcf6", "8f6fc901", "d86c581f", "dfd70d3b",
      "8c522cb8", "a93add20", "aa338f71", "dd5d0486",
    ],
    [T.weighted]: [
      "26209d45", "2a798b8e", "4c31fe23", "612b529b", "75833b40", "dfa9f918",
      "46a663d4", "545acfdc", "86169976", "9cb5a28e", "64316d7e",
      "7db582de", "ce24da2d", "13d19fda",
    ],
  },
  expected: {
    [T.sum]: 15,
    [T.change]: 13,
    [T.weighted]: 14,
  },
  total: 42,
};

export default plan;
