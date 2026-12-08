/**
 * Reshape plan: RMS CET Class 6 "Direction Sense" (11 q). Reshape plan: RMS CET Class 6 "Direction Sense" (11 q). Every key re-solved and agreed; no notices. Turns and facing, then distance and final position.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Turns and Facing",
  t1: "Distance and Final Position",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Direction Sense",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["6125da3d", "dda8bbc0", "e5137eb1", "1d2ecf97", "c6271e96", "8d76fe91", "46c42fdd"],
    [T.t1]: ["5eb0d549", "588676ed", "3fc4a7f3", "8ae56f5c"],
  },
  expected: { [T.t0]: 7, [T.t1]: 4 },
  total: 11,
};

export default plan;
