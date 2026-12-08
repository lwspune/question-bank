/**
 * Reshape plan: RMS CET Class 6 "The Earth and Space" (8 q). Every key re-solved and agreed; no notices. One page: Earth's movements and time, the sky and air, and branches of science.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Earth, Sky and Science",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "The Earth and Space",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["6f217837", "fe7c4b69", "3e6b38d6", "c44dd200", "b3b4fd13", "d2465031", "962ac7d0", "a3044be6"],
  },
  expected: { [T.t0]: 8 },
  total: 8,
};

export default plan;
