/**
 * Reshape plan: MPSC State Services Prelims "Post-Independence India" (18 q). Every key re-solved.
 * Cancelled by MPSC (no key; never featured): a8aca077.
 * Owner notice (never featured): 81cb94d3 (India recognised the People's Republic on 30 December 1949).
 * Key that could not be confirmed from a second source, tagged but never featured or taught as
 * fact: c72a38c3 (the Hyderabad State Congress leaders' posts).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Integration and the Making of States",
  t1: "Education Commissions and Policy",
  t2: "Foreign Policy and Politics",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Post-Independence India",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["b4cb26b0", "ec2cf2b6", "3fa76ac4", "c72a38c3", "96f00350", "11fb5d51", "48887736", "37d310dd"],
    [T.t1]: ["96418ae6", "aa9c7692", "2e18e86f", "6f750dce"],
    [T.t2]: ["81cb94d3", "86a3d6eb", "c5389755", "2405ac89", "502b2002", "a8aca077"],
  },
  expected: { [T.t0]: 8, [T.t1]: 4, [T.t2]: 6 },
  total: 18,
};

export default plan;
