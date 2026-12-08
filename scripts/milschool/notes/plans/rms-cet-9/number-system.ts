/**
 * Reshape plan: RMS CET Class 9 "Number System" (7 q). Every key re-solved and agreed. 81dc29ea carries a notice (7 and 11 both right; grace), never featured. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Numbers, Digits and Divisibility",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Number System",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["d018ca69", "88a9ec19", "b3f1d06e", "81dc29ea", "973cf570", "af0a7e3a", "dbb985e0"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
