/**
 * Reshape plan: RMS CET Class 6 "Plane Figures" (6 q). Every key re-solved and agreed; one page (polygons, triangles, parts of a circle).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Polygons, Triangles and Circles",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Plane Figures",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["3688c944", "c9c226d5", "80f054c5", "dcbb9bad", "9b39af96", "d2b750a1"],
  },
  expected: { [T.t0]: 6 },
  total: 6,
};

export default plan;
