/**
 * Reshape plan: AISSEE Class 9 "Lines and Angles" (9 q, 2021, 2022 and 2024-2026). Every key re-solved and
 * agreed, the five figure rows against their figures. One page: angle pairs, parallel lines and a
 * transversal, and angles in a figure with parallel lines.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { parallel: "Parallel Lines and Angles" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Lines and Angles",
  order: [T.parallel],
  byPrefix: {
    [T.parallel]: ["497e274e", "83f2b89d", "feae3d7c", "9fa3f653", "e8a3fc28", "a31b563d", "f981bdc7", "50bef369", "b68feb15"],
  },
  expected: { [T.parallel]: 9 },
  total: 9,
};

export default plan;
