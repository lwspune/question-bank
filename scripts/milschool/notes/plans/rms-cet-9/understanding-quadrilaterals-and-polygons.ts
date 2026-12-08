/**
 * Reshape plan: RMS CET Class 9 "Understanding Quadrilaterals and Polygons" (12 q). Every key re-solved and agreed (rhombus ADB 50, parallelogram DBC 38). One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Quadrilaterals and Polygons",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Understanding Quadrilaterals and Polygons",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["0c157f92", "45cc1346", "966fbff6", "b7bc0d04", "c3227ca9", "866c267e", "b3ceb86c", "f2bbe89b", "676f9f32", "77869ea6", "7eb38961", "b80ccfaa"],
  },
  expected: { [T.t0]: 12 },
  total: 12,
};

export default plan;
