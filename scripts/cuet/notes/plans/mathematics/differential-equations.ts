import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Differential Equations (16 q, 2023-2026), re-cut for /notes into two pages:
 * order, degree and variables separable; and homogeneous and linear equations. Every key
 * re-derived 2026-12-16: all 16 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Differential Equations",
  order: ["Order, Degree and Separable Equations", "Homogeneous and Linear Equations"],
  bySubtopic: {
    "Order, Degree and Separable Equations": ["Order and Degree of a Differential Equation", "Variables Separable"],
    "Homogeneous and Linear Equations": ["Homogeneous Differential Equations", "Linear Differential Equations"],
  },
  expected: {
    "Order, Degree and Separable Equations": 9,
    "Homogeneous and Linear Equations": 7,
  },
  total: 16,
};
export default plan;
