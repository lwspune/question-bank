import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Vector Algebra (13 q, 2023-2026), one /notes page: adding vectors and collinear
 * points, the dot product, and the cross product. Every key re-derived 2026-12-16: all agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Vector Algebra",
  order: ["Vectors: Addition, Dot and Cross Products"],
  bySubtopic: {
    "Vectors: Addition, Dot and Cross Products": [
      "Addition of Vectors",
      "Section Formula",
      "Scalar (Dot) Product and Projection",
      "Vector (Cross) Product",
    ],
  },
  expected: { "Vectors: Addition, Dot and Cross Products": 13 },
  total: 13,
};
export default plan;
