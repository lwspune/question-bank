/**
 * Reshape plan: RMS CET Class 9 "Coal and Petroleum" (7 q). Every key re-solved and agreed. bf33bbab and 751f28e2 are the same question. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Coal, Petroleum and Natural Gas",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Coal and Petroleum",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["2aedc79a", "bf33bbab", "ef954a10", "751f28e2", "d3f19753", "5f8c73a3", "d5f737c8"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
