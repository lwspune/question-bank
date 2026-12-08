/**
 * Reshape plan: RMS CET Class 6 "Calendar and Clock" (10 q). Reshape plan: RMS CET Class 6 "Calendar and Clock" (10 q). Every key re-solved and agreed (1 Nov 2024 and 1 Jan 2010 checked against the real calendar); no notices. Calendars, then clocks and time.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Calendars",
  t1: "Clocks and Time",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Calendar and Clock",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["771c87d2", "60d49617", "469c6af8", "2eee2baf", "96fdfaa7", "918dbdeb"],
    [T.t1]: ["35a40094", "45c47329", "5b8a201a", "8eed1bc1"],
  },
  expected: { [T.t0]: 6, [T.t1]: 4 },
  total: 10,
};

export default plan;
