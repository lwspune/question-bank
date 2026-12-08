/**
 * Reshape plan: RMS CET Class 6 "Volume" (5 q). Every key re-solved and agreed; one page (faces, edges and vertices, then the volume of a cube and a cuboid).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { page: "Solid Shapes and Volume" } as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Volume",
  order: [T.page],
  byPrefix: { [T.page]: ["5dd64932", "3ed7e0ec", "939a2c02", "465f79db", "e18b59ad"] },
  expected: { [T.page]: 5 },
  total: 5,
};

export default plan;
