/**
 * Reshape plan: RMS CET Class 9 "Synthetic Fibres and Plastics" (5 q). Every key re-solved and agreed. One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Fibres and Plastics",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Science",
  chapter: "Synthetic Fibres and Plastics",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["c6951a7e", "cb7c3a39", "98944f4b", "a601d9d9", "d22d3877"],
  },
  expected: { [T.t0]: 5 },
  total: 5,
};

export default plan;
