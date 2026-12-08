/**
 * Reshape plan: RMS CET Class 9 "Materials: Metals and Non-Metals" (14 q). Every key re-solved and agreed (e1fa6ad0: sodium and phosphorus compounds in fertilisers, defensible). One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Metals and Non-Metals",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Materials: Metals and Non-Metals",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["95d92eeb", "95e9ac66", "bde36652", "d194850d", "e1fa6ad0", "ea3100ba", "3ebfeed5", "955f02b7", "bad5bec8", "d17cc0dc", "eabe0edc", "f62285e2", "92c17020", "dd3f37a8"],
  },
  expected: { [T.t0]: 14 },
  total: 14,
};

export default plan;
