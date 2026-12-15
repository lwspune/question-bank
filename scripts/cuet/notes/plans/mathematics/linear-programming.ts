import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Linear Programming (15 q, 2023-2026), one /notes page: half-planes and the
 * feasible region, the corner point method, and a best value at two corners. Every key
 * re-derived 2026-12-16: all 15 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Linear Programming",
  order: ["Feasible Regions and Corner Points"],
  bySubtopic: {
    "Feasible Regions and Corner Points": ["Linear Inequalities and Half-Planes", "Graphical Solution and the Feasible Region"],
  },
  expected: { "Feasible Regions and Corner Points": 15 },
  total: 15,
};
export default plan;
