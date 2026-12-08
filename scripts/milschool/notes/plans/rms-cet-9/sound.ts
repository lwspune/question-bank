/**
 * Reshape plan: RMS CET Class 9 "Sound" (8 q). Every key re-solved and agreed; d584942d's 2 kHz is likely a misprint of 20 kHz (B still the only fit), not featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Sound",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Sound",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["71422bdb", "edbef727", "73a6142c", "96ce6c29", "e43dd7da", "d499a424", "d584942d", "ed7ceaf4"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
