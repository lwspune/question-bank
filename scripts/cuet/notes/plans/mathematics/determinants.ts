import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Determinants (19 q, 2023-2026), re-cut for /notes into two pages:
 * evaluating determinants and their properties; and the adjoint, the inverse and linear
 * systems. Every key re-derived 2026-12-16: 18 agree. 2025 Q24 keys "(adj A)B = O gives
 * infinitely many solutions" as true, where NCERT says the system may also have none:
 * key kept, never featured, on the owner's list.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Determinants",
  order: ["Evaluating Determinants and their Properties", "Adjoint, Inverse and Systems of Equations"],
  bySubtopic: {
    "Evaluating Determinants and their Properties": ["Determinant and its Properties", "Area of a Triangle", "Minors and Cofactors"],
    "Adjoint, Inverse and Systems of Equations": ["Adjoint and Inverse of a Matrix", "Solving System of Linear Equations"],
  },
  expected: {
    "Evaluating Determinants and their Properties": 11,
    "Adjoint, Inverse and Systems of Equations": 8,
  },
  total: 19,
};
export default plan;
