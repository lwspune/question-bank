/**
 * HSC Mathematics Matrices: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links Elementary transformations, Minors and cofactors, Singular matrices,
 * Matrix equations and Cayley–Hamilton down to Determinants and Matrices; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { DETERMINANT_VALUE, MULTIPLYING, SPECIAL_SQUARE, TRANSPOSE } from "./basics";

const mx = learnChapter("matrices");
const TRANSFORMATIONS = mx("C01", "Elementary transformations");
const INVERSE_BY_TRANSFORMATIONS = mx("C02", "Inverse by elementary transformations");
const MINORS = mx("C03", "Minors and cofactors");
const ADJOINT = mx("C04", "Adjoint of a matrix");
const SINGULAR = mx("C05", "Singular and invertible matrices");
const INVERSE_BY_ADJOINT = mx("C06", "Inverse by the adjoint method");
const INVERSE_PROPERTIES = mx("C07", "Properties of the inverse and adjoint");
const MATRIX_EQUATIONS = mx("C08", "Matrix equations");
const BY_INVERSION = mx("C09", "Solving equations by inversion");
const BY_REDUCTION = mx("C10", "Solving equations by reduction");
const WORD_PROBLEMS = mx("C11", "Word problems as linear systems");

const SKILLS: ChapterMap["skills"] = {
  "hscmmx-operations": [TRANSFORMATIONS],
  "hscmmx-reduce": [TRANSFORMATIONS],
  "hscmmx-scalar": [SPECIAL_SQUARE, MULTIPLYING],
  "hscmmx-row-inverse": [INVERSE_BY_TRANSFORMATIONS],
  "hscmmx-column-inverse": [INVERSE_BY_TRANSFORMATIONS],
  "hscmmx-special-inverse": [INVERSE_BY_ADJOINT],
  "hscmmx-cofactor": [MINORS],
  "hscmmx-adjoint": [ADJOINT],
  "hscmmx-adj-identity": [ADJOINT, INVERSE_PROPERTIES],
  "hscmmx-invertible": [SINGULAR],
  "hscmmx-inverse-two": [INVERSE_BY_ADJOINT],
  "hscmmx-inverse-three": [INVERSE_BY_ADJOINT],
  "hscmmx-matrix-equation": [MATRIX_EQUATIONS],
  "hscmmx-inversion": [BY_INVERSION],
  "hscmmx-reduction": [BY_REDUCTION],
  "hscmmx-word-problems": [WORD_PROBLEMS],
};

/** skill <- needs: the links NDA Maths has not made (naming Determinants and Matrices also
 *  brings in NDA's five links into this chapter). */
const CROSS: CrossLink[] = [
  { skill: ADJOINT, needs: TRANSPOSE }, // adj A is the transpose of the cofactor matrix
  { skill: INVERSE_BY_ADJOINT, needs: DETERMINANT_VALUE }, // A⁻¹ = adj A / |A|
];

export const MATRICES: ChapterMap = {
  bankChapter: "Matrices",
  notes: "matrices",
  skills: SKILLS,
  cross: CROSS,
};
