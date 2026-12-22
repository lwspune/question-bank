/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Time and Work" (43 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 43 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees
 * with the method its stem asks for; no row opens with a Note. One row is impossible as printed
 * (15eaca78: B alone at 1/60 a day is faster than B and C together at 1/72, so C would have to
 * undo work); it stays on its page and is never featured.
 * The ingest filed the rows under five subtopics. Cut here by the method that solves the row, into
 * four pages: work rates (unit rates, one worker's time from the pair's, and the three "Efficiency
 * Ratios" rows, which use the same subtraction of one-day rates before the percentage step);
 * man-days and man-hours (provisions and the workers x hours x days rule); alternate days; pipes
 * and cisterns.
 * PRIVATE rows: none is in the dump (43 rows = the manifest's count). If the dry run names one,
 * file it by its old subtopic: Work Rates and Efficiency Ratios to the first page, Man-Days and
 * Man-Hours to the second, Working on Alternate Days to the third, Pipes and Cisterns to the last.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  rates: "Work Rates",
  mandays: "Man-Days and Man-Hours",
  alternate: "Working on Alternate Days",
  pipes: "Pipes and Cisterns",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Time and Work",
  order: [T.rates, T.mandays, T.alternate, T.pipes],
  byPrefix: {
    [T.rates]: [
      "2c1f08ec", "a02410b5", "c63ff553", "443d355d", "84969afa", "84efa94a", "c1146c73", "15eaca78",
      "69f67b8d", "e0319caa",
    ],
    [T.mandays]: [
      "2f9db620", "52def7bc", "558de4e7", "57a0ab1c", "a4f8ad16", "c95cc549", "ee8748ad", "fbbdd7d7",
      "81cc9199", "a66e2513", "b354c298",
    ],
    [T.alternate]: ["1849e479", "1fe5ad1a", "2f3735f6", "a0b874d6", "3fff5efc", "792ffa24", "880b9002"],
    [T.pipes]: [
      "00215a0b", "0e1eb083", "217b5ccd", "250602be", "266380a6", "26df13aa", "28b52141", "64a71fe4",
      "a16e2534", "c28606bc", "c1072860", "b165754f", "cc75239d", "36184ada", "8813a016",
    ],
  },
  expected: {
    [T.rates]: 10,
    [T.mandays]: 11,
    [T.alternate]: 7,
    [T.pipes]: 15,
  },
  total: 43,
};

export default plan;
