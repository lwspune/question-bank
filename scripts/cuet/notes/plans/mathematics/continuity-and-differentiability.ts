import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Continuity and Differentiability (17 q, 2023-2026), re-cut for /notes into
 * two pages: where a function is continuous and differentiable; and the rules for derivatives.
 * Every key re-derived 2026-12-16: all 17 agree (2023 Q26 and 2025 Q25 are the same question).
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Continuity and Differentiability",
  order: ["Continuity and Differentiability at a Point", "Rules of Differentiation and Second Derivatives"],
  bySubtopic: {
    "Continuity and Differentiability at a Point": ["Continuity"],
    "Rules of Differentiation and Second Derivatives": [
      "Differentiability and the Chain Rule",
      "Derivatives of Implicit and Inverse Trigonometric Functions",
      "Logarithmic Differentiation",
      "Derivatives of Functions in Parametric Form",
      "Second Order Derivatives",
    ],
  },
  byPrefix: {
    "Continuity and Differentiability at a Point": ["dce0f4c8", "05417cc9"],
  },
  expected: {
    "Continuity and Differentiability at a Point": 7,
    "Rules of Differentiation and Second Derivatives": 10,
  },
  total: 17,
};
export default plan;
