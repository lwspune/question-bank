/**
 * MHT-CET Maths Determinants and Matrices: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts. MHT-CET's Learn course has no lesson on the inverse itself, so
 * the inverse concepts lean on cofactors, multiplication and the transpose.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const dm = learnChapter("determinants-and-matrices");
const VALUE = dm("C01", "Value of a determinant");
const MINORS_COFACTORS = dm("C02", "Minors and cofactors");
const PROPERTIES = dm("C03", "Properties of determinants");
const CRAMER = dm("C04", "Cramer's rule");
const CONSISTENCY = dm("C05", "Consistency of three equations");
const MULTIPLYING = dm("C09", "Multiplying matrices");
const MULTIPLICATION_PROPERTIES = dm("C10", "Properties of matrix multiplication");
const TRANSPOSE = dm("C11", "The transpose");
const SYMMETRIC = dm("C12", "Symmetric and skew-symmetric matrices");
const SPECIAL = dm("C13", "Special square matrices");

export const DETERMINANTS_MATRICES: ChapterMap = {
  bankChapter: "Determinants and Matrices",
  notes: "determinants-and-matrices",
  skills: {
    "cetdm-determinant-and-cofactor-expansion": [VALUE, MINORS_COFACTORS],
    "cetdm-adjoint-and-a-adj-a-identity": [MINORS_COFACTORS, MULTIPLYING],
    "cetdm-determinant-of-adjoint-and-scalar-multiple": [PROPERTIES, MINORS_COFACTORS],
    "cetdm-a-adj-a-equals-a-a-transpose": [MINORS_COFACTORS, TRANSPOSE, MULTIPLYING],
    "cetdm-determinant-equations-and-singularity": [VALUE, PROPERTIES],
    "cetdm-inverse-of-a-2x2-matrix": [MINORS_COFACTORS, VALUE],
    "cetdm-inverse-of-a-matrix-expression": [MULTIPLYING, MINORS_COFACTORS],
    "cetdm-trig-matrices-adjoint-equals-transpose": [MINORS_COFACTORS, TRANSPOSE],
    "cetdm-inverse-of-a-product": [MULTIPLICATION_PROPERTIES, MINORS_COFACTORS],
    "cetdm-verify-a-a-inverse-equals-i": [MULTIPLYING, SPECIAL],
    "cetdm-cayley-hamilton-for-2x2": [MULTIPLYING, VALUE],
    "cetdm-inverse-as-alpha-i-plus-beta-a": [MULTIPLYING, MULTIPLICATION_PROPERTIES],
    "cetdm-factored-matrix-polynomial-gives-the-inverse": [MULTIPLICATION_PROPERTIES],
    "cetdm-powers-of-a-matrix-cycle": [MULTIPLYING],
    "cetdm-solve-ax-equals-b": [CRAMER, MULTIPLYING],
    "cetdm-homogeneous-system-non-trivial-solution": [CONSISTENCY],
    "cetdm-symmetric-and-skew-symmetric-decomposition": [SYMMETRIC],
  },
  cross: [],
};
