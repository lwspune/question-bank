import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Relations and Functions (9 q, 2023-2026), re-cut for /notes into two pages:
 * relations; and functions. Every key re-derived 2026-12-16: all agree (2023 Q46 was dropped by NTA).
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Relations and Functions",
  order: ["Relations: Reflexive, Symmetric, Transitive and Equivalence", "Functions: One-One, Onto and Invertible"],
  bySubtopic: {
    "Relations: Reflexive, Symmetric, Transitive and Equivalence": ["Types of Relations", "Equivalence Relations and Classes"],
    "Functions: One-One, Onto and Invertible": ["One-One and Onto Functions", "Composition and Invertible Functions"],
  },
  expected: {
    "Relations: Reflexive, Symmetric, Transitive and Equivalence": 4,
    "Functions: One-One, Onto and Invertible": 5,
  },
  total: 9,
};
export default plan;
