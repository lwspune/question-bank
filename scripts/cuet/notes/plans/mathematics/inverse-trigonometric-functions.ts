import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Inverse Trigonometric Functions (6 q, 2023-2026): too thin for two pages,
 * so its three subtopics become one. Every key re-derived 2026-12-16: all 6 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Inverse Trigonometric Functions",
  order: ["Principal Values and Properties of Inverse Trigonometric Functions"],
  bySubtopic: {
    "Principal Values and Properties of Inverse Trigonometric Functions": [
      "Domains, Ranges and Principal Value Branches",
      "Evaluating Inverse Trigonometric Expressions",
      "Properties of Inverse Trigonometric Functions",
    ],
  },
  expected: { "Principal Values and Properties of Inverse Trigonometric Functions": 6 },
  total: 6,
};
export default plan;
