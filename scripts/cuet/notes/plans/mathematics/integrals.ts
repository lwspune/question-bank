import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Integrals (18 q, 2023-2026), re-cut for /notes into two pages: methods of
 * indefinite integration; and definite integrals with their properties. Every key re-derived
 * 2026-12-16: all 18 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Integrals",
  order: ["Methods of Indefinite Integration", "Evaluating Definite Integrals and their Properties"],
  bySubtopic: {
    "Methods of Indefinite Integration": [
      "Integration as the Inverse of Differentiation",
      "Integration by Substitution",
      "Integration by Partial Fractions",
      "Integrals of Some Particular Functions",
      "Integrals of Special Forms",
    ],
    "Evaluating Definite Integrals and their Properties": [
      "Definite Integrals and the Fundamental Theorem",
      "Properties of Definite Integrals",
      "Definite Integrals by Substitution",
    ],
  },
  expected: {
    "Methods of Indefinite Integration": 10,
    "Evaluating Definite Integrals and their Properties": 8,
  },
  total: 18,
};
export default plan;
