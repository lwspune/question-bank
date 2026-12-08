/**
 * Reshape plan: RMS CET Class 6 "Environment" (8 q). Every key re-solved and agreed; no notices. One page: parks and sanctuaries, then saving water and cutting waste.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Parks, Water and Waste",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "Environment",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["bec2f576", "7e87ab50", "9a8774bb", "4b56fa15", "bbb54451", "fb76e535", "ed44c196", "7a4ee965"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
