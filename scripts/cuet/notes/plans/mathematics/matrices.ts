import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Matrices (20 q, 2023-2026), re-cut for /notes into three pages: types and
 * multiplication; identities from a given power (A² = A and the like); and transpose with
 * symmetric and skew-symmetric matrices. Every key re-derived 2026-12-16: all 20 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Matrices",
  order: [
    "Types of Matrices and Matrix Multiplication",
    "Matrix Identities: Powers and Polynomials",
    "Transpose, Symmetric and Skew-Symmetric Matrices",
  ],
  bySubtopic: {
    "Types of Matrices and Matrix Multiplication": [
      "Order and Types of Matrices",
      "Equality of Matrices",
      "Multiplication of Matrices",
    ],
    "Transpose, Symmetric and Skew-Symmetric Matrices": ["Transpose of a Matrix", "Symmetric and Skew-Symmetric Matrices"],
  },
  byPrefix: {
    "Matrix Identities: Powers and Polynomials": ["f2d966be", "def7fd3d", "e13905d6", "18ad1ec9", "4cefc980", "7f15a806"],
  },
  expected: {
    "Types of Matrices and Matrix Multiplication": 7,
    "Matrix Identities: Powers and Polynomials": 6,
    "Transpose, Symmetric and Skew-Symmetric Matrices": 7,
  },
  total: 20,
};
export default plan;
