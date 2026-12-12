/**
 * NDA Maths Matrices & Determinants (2026-12-12). Learn splits the chapter in two: the
 * Class 11 book's "determinants-and-matrices" (value, properties, Cramer, matrix algebra) and the
 * Class 12 "matrices" (cofactors, adjoint, inverse, systems). Down below: Class 10 algebra's 2 x 2
 * determinant and two-variable Cramer's rule. A few concepts lean on other chapters' skills
 * directly (powers of i, omega, nCr, AP, sums of r, derivatives, trig identities), so a gap there
 * is found too. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const dm = learnChapter("determinants-and-matrices");
const mx = learnChapter("matrices");
const le10 = learnChapter("linear-equations-10");

// Class 11: determinants and matrix algebra
const DET_VALUE = dm("C01", "Value of a determinant");
const DET_COFACTORS = dm("C02", "Minors and cofactors");
const DET_PROPERTIES = dm("C03", "Properties of determinants");
const CRAMER = dm("C04", "Cramer's rule");
const TYPES = dm("C07", "Types of matrices");
const ADD_SCALAR = dm("C08", "Adding matrices and scalar multiples");
const MULTIPLY = dm("C09", "Multiplying matrices");
const MULTIPLY_RULES = dm("C10", "Properties of matrix multiplication");
const TRANSPOSE = dm("C11", "The transpose");
const SYMMETRIC = dm("C12", "Symmetric and skew-symmetric matrices");
const SPECIAL = dm("C13", "Special square matrices");
// Class 12: inverse and systems
const ELEMENTARY = mx("C01", "Elementary transformations");
const MX_COFACTORS = mx("C03", "Minors and cofactors");
const ADJOINT = mx("C04", "Adjoint of a matrix");
const SINGULAR = mx("C05", "Singular and invertible matrices");
const INVERSE = mx("C06", "Inverse by the adjoint method");
const INVERSE_RULES = mx("C07", "Properties of the inverse and adjoint");
const MATRIX_EQUATIONS = mx("C08", "Matrix equations");
const BY_INVERSION = mx("C09", "Solving equations by inversion");
const CAYLEY_HAMILTON = mx("C12", "The Cayley–Hamilton theorem");
// Class 10
const DET_VALUE_10 = le10("C05", "Value of a determinant");
const CRAMER_10 = le10("C06", "Cramer's rule");
// Other chapters, used directly
const CHOICES = learnChapter("permutations-and-combinations")("C01", "Adding or multiplying choices");
const NCR_RULES = learnChapter("permutations-and-combinations")("C10", "Properties of nCr");
const DIVISORS = learnChapter("permutations-and-combinations")("C16", "Divisors and factorials");
const SUMS_OF_POWERS = learnChapter("sequences-and-series")("C13", "Sums of r, r² and r³");
const AP_TERM = learnChapter("sequences-and-series")("C16", "A.P. and its nth term");
const POWERS_OF_I = learnChapter("complex-numbers")("C02", "Powers of i");
const USING_OMEGA = learnChapter("complex-numbers")("C21", "Using ω");
const FUNDAMENTAL = learnChapter("trigonometric-functions")("C05", "The fundamental identities");
const SUM_SIN_COS = learnChapter("compound-and-multiple-angles")("C01", "sin and cos of a sum or difference");
const FACTOR_THEOREM = learnChapter("polynomials-9")("C09", "Factor theorem");
const STANDARD_DERIVATIVES = learnChapter("differentiation")("C03", "Standard derivatives");

const SKILLS: Record<string, SkillRef[]> = {
  // Matrices: order, algebra, powers & equations
  "what-is-a-matrix": [TYPES],
  "matrix-equality-addition-scalar": [ADD_SCALAR],
  "matrix-multiplication": [MULTIPLY],
  // k^(mn) fillings by the multiplication principle; the possible orders are the divisor pairs
  "counting-matrices": [TYPES, CHOICES, DIVISORS],
  "transpose-rules": [TRANSPOSE],
  "powers-of-a-matrix": [MULTIPLY_RULES],
  "matrix-polynomials-and-equations": [CAYLEY_HAMILTON, MULTIPLY_RULES],
  "matrix-algebra-caveats": [MULTIPLY_RULES],
  // Special matrices
  "special-matrix-types": [TYPES, SPECIAL],
  "symmetric-and-skew-symmetric": [SYMMETRIC],
  "diagonal-scalar-identity": [TYPES],
  "orthogonal-matrices": [SPECIAL],
  "rotation-matrices": [SPECIAL, SUM_SIN_COS], // R(a)R(b) = R(a + b) is the compound-angle formula
  "idempotent-involutory": [SPECIAL],
  // Determinants: evaluation and properties
  "evaluating-determinants": [DET_VALUE],
  "det-products-scalar-powers": [DET_PROPERTIES],
  "core-determinant-properties": [DET_PROPERTIES],
  "singular-and-determinant-equations": [SINGULAR, DET_VALUE],
  "factor-theorem-determinants": [DET_PROPERTIES, FACTOR_THEOREM],
  "cyclic-determinants": [DET_PROPERTIES],
  "sum-of-determinants": [DET_VALUE, SUMS_OF_POWERS],
  "structured-determinant-cases": [DET_PROPERTIES],
  "differentiating-a-determinant": [DET_PROPERTIES, STANDARD_DERIVATIVES],
  "binomial-coefficient-determinants": [DET_PROPERTIES, NCR_RULES], // Pascal's identity is a property of nCr
  // Special determinants: trig, complex, omega, polynomial
  "trigonometric-determinants": [DET_VALUE, FUNDAMENTAL],
  "complex-entry-determinants": [DET_VALUE, POWERS_OF_I],
  "roots-of-unity-determinants": [DET_PROPERTIES, USING_OMEGA],
  "polynomial-progression-determinants": [DET_PROPERTIES, AP_TERM],
  // Cofactors, adjoint and inverse
  "minors-and-cofactors": [DET_COFACTORS],
  adjoint: [ADJOINT],
  "adjoint-properties": [INVERSE_RULES],
  "inverse-via-adjoint": [INVERSE],
  "inverse-properties": [INVERSE_RULES],
  "inverse-of-special-matrices": [INVERSE, SPECIAL],
  // Linear systems
  "consistency-and-determinant": [BY_INVERSION, SINGULAR],
  "cramers-rule": [CRAMER],
  "homogeneous-and-solution-space": [SINGULAR, BY_INVERSION],
  "parameter-for-consistency": [SINGULAR, DET_VALUE],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  // Class 12 matrices rest on the Class 11 determinant and matrix algebra
  { skill: MX_COFACTORS, needs: DET_VALUE },
  { skill: SINGULAR, needs: DET_VALUE },
  { skill: ELEMENTARY, needs: TYPES },
  { skill: MATRIX_EQUATIONS, needs: MULTIPLY_RULES }, // which side the inverse goes: AB is not BA
  { skill: CAYLEY_HAMILTON, needs: MULTIPLY_RULES },
  // Class 11 determinants rest on the Class 10 2 x 2 determinant and two-variable Cramer
  { skill: DET_VALUE, needs: DET_VALUE_10 },
  { skill: CRAMER, needs: CRAMER_10 },
];

export const MATRICES_DETERMINANTS: ChapterMap = {
  bankChapter: "Matrices & Determinants",
  notes: "matrices-determinants",
  skills: SKILLS,
  cross: CROSS,
};
