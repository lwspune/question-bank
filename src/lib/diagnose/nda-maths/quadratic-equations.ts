/**
 * NDA Maths Quadratic Equations (2026-12-12): Learn's Class 11 "quadratic-equations" chapter, with
 * the Class 10 chapter under it (formula, factorisation, nature of roots, sum and product) and
 * Class 9 polynomials and absolute value under that. Cube roots of unity come from complex
 * numbers, means from sequences, log equations from logarithms. Shape: src/lib/diagnose/pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const qe = learnChapter("quadratic-equations");
const q10 = learnChapter("quadratic-equations-10");
const p9 = learnChapter("polynomials-9");
const rn9 = learnChapter("real-numbers-9");

const SOLVING = qe("C01", "Solving a quadratic equation");
const DISCRIMINANT = qe("C02", "The discriminant and the nature of roots");
const SUM_PRODUCT = qe("C03", "Sum and product of the roots");
const EXPRESSIONS = qe("C04", "Expressions in the roots");
const FORMING = qe("C05", "Forming an equation from its roots");
const RELATIONS = qe("C06", "Relations between the roots");
const COMMON_ROOTS = qe("C07", "Common roots");
const SIGN_EXTREME = qe("C08", "Sign and extreme value of a quadratic");
const ROOT_SIGNS = qe("C09", "Roots of given signs");
const REDUCE = qe("C10", "Equations that reduce to quadratics");

const IS_QUADRATIC_10 = q10("C01", "Is it a quadratic equation?");
const FACTORISATION_10 = q10("C03", "Solving by factorisation");
const FORMULA_10 = q10("C05", "The quadratic formula");
const NATURE_10 = q10("C06", "Nature of roots");
const SUM_PRODUCT_10 = q10("C07", "Sum and product of the roots");
const EXPRESSIONS_10 = q10("C08", "Expressions in the roots");
const FORMING_10 = q10("C09", "Forming an equation from its roots");

const DEGREE_9 = p9("C01", "Polynomials and their degree");
const VALUE_9 = p9("C07", "Value of a polynomial");
const FACTORISING_9 = p9("C10", "Factorising quadratic polynomials");
const ABS_EQUATIONS_9 = rn9("C13", "Equations with absolute value");
const IRRATIONAL_9 = rn9("C04", "Irrational numbers");

const CUBE_ROOTS_OF_UNITY = learnChapter("complex-numbers")("C20", "Cube roots of unity");
const MEANS = learnChapter("sequences-and-series")("C10", "A.M., G.M. and H.M.");
const IS_AP = learnChapter("sequences-and-series")("C19", "Is it an A.P.?");
const LOG_EQUATIONS = learnChapter("logarithms")("C03", "Logarithmic equations");

const SKILLS: Record<string, SkillRef[]> = {
  // Nature of roots and boundary conditions
  "qe-what-is-a-quadratic": [IS_QUADRATIC_10],
  "qe-solving-methods": [SOLVING],
  "qe-discriminant-nature": [DISCRIMINANT],
  "qe-equal-roots-progressions": [DISCRIMINANT, IS_AP],
  "qe-difference-and-ratio-of-roots": [EXPRESSIONS, RELATIONS],
  "qe-vanishing-coefficient-sum": [VALUE_9, SOLVING],
  "qe-location-of-roots": [ROOT_SIGNS, SIGN_EXTREME],
  "qe-reduce-to-quadratic": [REDUCE, ABS_EQUATIONS_9],
  // Vieta's relations
  "qe-vieta-sum-product": [SUM_PRODUCT],
  "qe-symmetric-functions": [EXPRESSIONS, FORMING],
  "qe-special-root-relations": [RELATIONS, MEANS],
  "qe-cross-equation-conditions": [COMMON_ROOTS, RELATIONS],
  "qe-reduce-symmetric-substitution": [REDUCE],
  "qe-self-referential-roots": [RELATIONS, SUM_PRODUCT],
  "qe-structural-root-problems": [RELATIONS, IRRATIONAL_9],
  // Special quadratics
  "qe-cube-roots-of-unity": [CUBE_ROOTS_OF_UNITY],
  "qe-constructed-symmetric-equations": [SOLVING, SUM_PRODUCT],
  "qe-modulus-equations": [REDUCE, ABS_EQUATIONS_9],
  "qe-parametric-quadratics": [SOLVING, FACTORISING_9],
  "qe-logarithmic-quadratics": [REDUCE, LOG_EQUATIONS],
  "qe-constructed-from-roots": [FORMING, SUM_PRODUCT],
};

/** skill <- needs: each Class 11 step sits on its Class 10 twin, and that on Class 9 algebra. */
const CROSS: CrossLink[] = [
  { skill: SOLVING, needs: FORMULA_10 },
  { skill: SOLVING, needs: FACTORISATION_10 },
  { skill: DISCRIMINANT, needs: NATURE_10 },
  { skill: SUM_PRODUCT, needs: SUM_PRODUCT_10 },
  { skill: EXPRESSIONS, needs: EXPRESSIONS_10 },
  { skill: FORMING, needs: FORMING_10 },
  { skill: FACTORISATION_10, needs: FACTORISING_9 },
  { skill: IS_QUADRATIC_10, needs: DEGREE_9 },
];

export const QUADRATIC_EQUATIONS: ChapterMap = {
  bankChapter: "Quadratic Equations",
  notes: "quadratic-equations",
  skills: SKILLS,
  cross: CROSS,
};
