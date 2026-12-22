/**
 * Reshape plan: SSC CHSL Tier I "Time and Work" (31 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 31 stems and solutions (2026-12-22) and solved every key by hand: all 31 keys stand and
 * no row is flawed as printed. The ingest filed them under seven subtopics, four of them with one to
 * three rows. CHSL has about a sixth of CGL's rows, so the cut is three broad pages, in teaching
 * order: one day's work (adding rates, finding one worker from the team, pairs and linked rates);
 * then work as rate times time (efficiency and time ratios, pay shared by work, "twice as good and
 * N days fewer", man-days and man-hours, men and boys as equivalent workers, and the rain row, where
 * fewer days force a higher daily output); and last work done in stages (a worker joins or leaves,
 * turns on alternate days, and pipes, whose two "pipe C first, then A and B also" rows are a stage
 * problem on top of the pair-sum trick).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  rates: "Work Rates",
  efficiency: "Efficiency and Man-Days",
  stages: "Work in Stages and Pipes",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Time and Work",
  subject: "Quantitative Aptitude",
  order: [T.rates, T.efficiency, T.stages],
  byPrefix: {
    [T.rates]: [
      "b904edc5", "6712792c", "bdf2fcea",
      "a12ba86c", "bccf3a8d", "5b9c258d",
      "64dbd272", "725b5d6b",
    ],
    [T.efficiency]: [
      "0ecee6e3", "13636281", "9693962e", "99a6c56d",
      "92d495d7", "8aa4b176",
      "85109691", "9a82af5b", "ffd9e924", "107151e7",
      "570bb7a0",
    ],
    [T.stages]: [
      "fc6c4825", "5ce0a34e", "829c96dd", "e922fbc8", "ffeadf85", "ad01b2c8",
      "17070dd5", "1c797bc7", "422189ab",
      "3e664886", "2536f12e", "e1999ec0",
    ],
  },
  expected: {
    [T.rates]: 8,
    [T.efficiency]: 11,
    [T.stages]: 12,
  },
  total: 31,
};

export default plan;
