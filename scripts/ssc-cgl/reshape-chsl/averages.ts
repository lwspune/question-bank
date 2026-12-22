/**
 * Reshape plan: SSC CHSL Tier I "Averages" (27 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 27 stems and solutions (2026-12-22) and solved every key by hand: all 27 keys stand.
 * One row is flawed as printed and already carries a Note (02e344c6: the three pair averages do not
 * agree with the 2.5-mark gap). The ingest filed the rows under five subtopics, two of them with only
 * two or three rows. CHSL has about a quarter of CGL's rows, so the cut is two broad pages, in
 * teaching order: first the list itself (average to total, a missing value, every value scaled or
 * shifted, evenly spaced numbers, overlapping parts), then a group that changes (a wrong entry
 * corrected, members joining or leaving, members replaced, including the "same average as n years
 * ago" rows). Each page uses only the total-and-count idea the first page teaches.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  sum: "Sum and Mean",
  change: "Joining, Leaving and Corrections",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Averages",
  subject: "Quantitative Aptitude",
  order: [T.sum, T.change],
  byPrefix: {
    [T.sum]: [
      "64f1cdb8", "28b0fe6f", "4d10e6b2", "9a8bf1a0", "f2a7f590", "229e6733", "02e344c6",
      "0ce1f2b1", "1161f65d",
      "61dbc1a8", "85dbcd96", "f335d56d",
      "ae91bf89", "c0e105da",
    ],
    [T.change]: [
      "9a7ae1c5", "0ef1eab3", "319c034e", "a3ed5760", "28fc85c8",
      "f15abb53", "4066b393", "6c1b378c", "f9bfc8fb",
      "294f32de", "6ed39b3f", "a97f844f", "baffaae7",
    ],
  },
  expected: {
    [T.sum]: 14,
    [T.change]: 13,
  },
  total: 27,
};

export default plan;
