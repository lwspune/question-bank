/**
 * Reshape plan: RRB NTPC Undergraduate "Time and Work" (68 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 68 stems and solutions (2026-12-22). The ingest filed them under five subtopics, three of
 * them tiny (Work Rates 1, Men, Women and Equivalent Workers 3, Man-Days and Man-Hours 3). Re-cut
 * into four teaching pages: workers joining and leaving first (one day's work, LCM units, a team
 * that changes), then man-days and equivalent workers (the 3 + 3 + 1 small subtopics, plus the
 * 40-persons row 7d55d5d3, which is a man-days balance, not a rate problem), then pipes and
 * cisterns with every pipe open the whole time (net rate, an unknown leak, pairs of pipes), then
 * pipes opened, closed or switched in turns partway (the eleven two-stage tank rows).
 * No PRIVATE rows: the 32 UG transcripts carry exactly these 68 Time and Work rows.
 * Never featured: 11081f6a (Note row: men and women rates not given) and 632a3460 (no Note, but
 * the data make tap B's rate negative, see the prep report).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  joining: "Workers Joining and Leaving",
  mandays: "Man-Days and Equivalent Workers",
  pipes: "Pipes and Cisterns",
  phases: "Pipes Closed or Opened Midway",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Time and Work",
  order: [T.joining, T.mandays, T.pipes, T.phases],
  byPrefix: {
    [T.joining]: [
      // was Workers Joining and Leaving: two workers, then one leaves
      "1c455dcc", "1e48caf7", "2e3cb8fc", "35e31f08", "378eb1d5", "4a73a8e9", "5b510580", "5bf9251f",
      "5c19a27d", "6553ade7", "7ad63ca4", "9d486627", "a5137b5b", "b7cbb0f0", "ece3f9ae", "edefddea",
      "ef8fab14", "fbb97d3b",
      // three workers, one leaves
      "01cec988", "41ec74e2", "cdd3a4e2", "fef6e8cf",
      // leaving a few days before the end
      "16d66fb3", "2ed38a44",
    ],
    [T.mandays]: [
      // was Man-Days and Man-Hours
      "1ae02214", "8763befe", "9534b48c",
      // was Workers Joining and Leaving: 10 of 40 persons leave, a man-days balance
      "7d55d5d3",
      // was Work Rates
      "0dd9007e",
      // was Men, Women and Equivalent Workers
      "11081f6a", "e5624467", "e69614b5",
    ],
    [T.pipes]: [
      // was Pipes and Cisterns: every pipe open throughout
      "0ed00a60", "19193402", "1ac99d3c", "2e9535ca", "36acb731", "4b1a24b5", "5c1c6c93", "773f9025",
      "7aeab334", "7e1f8b06", "80c2af77", "87b9110e", "8cb761a0", "91d7941b", "ac785186", "b77ca291",
      "ecc8f264", "fb337136",
      // an unknown outlet or leak
      "11589e48", "d7ab6130", "deb94601",
      // pairs of pipes, and the three-pipe quadratic
      "3cf64825", "c100afc3", "632a3460", "79c4b0db",
    ],
    [T.phases]: [
      // was Pipes and Cisterns: a pipe closed, opened late, or pipes in turns
      "00915572", "0838a875", "096b5a73", "161c46ed", "64c7d845", "68ec4f08", "93942d2f", "a662dabd",
      "b276df26", "f80ae443", "fa643469",
    ],
  },
  expected: {
    [T.joining]: 24,
    [T.mandays]: 8,
    [T.pipes]: 25,
    [T.phases]: 11,
  },
  total: 68,
};

export default plan;
