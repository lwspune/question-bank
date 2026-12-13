/**
 * HSC Mathematics Trigonometric Functions: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * The Learn chapter is trigonometric-functions-12 (Class 11's is trigonometric-functions).
 * NDA Maths already links nine of its skills down to Trigonometry I and II; naming those two
 * chapters here brings those links in, so only new links are listed.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { POLAR_11, RANGE_PERIOD, SUM_INTO_PRODUCT } from "./basics";

const tf = learnChapter("trigonometric-functions-12");
const PRINCIPAL = tf("C01", "Principal solutions");
const GENERAL_SIN = tf("C02", "General solution of sin θ = sin α");
const GENERAL_COS_TAN = tf("C03", "General solutions of cos θ and tan θ");
const SQUARED = tf("C04", "Equations in sin²θ, cos²θ, tan²θ");
const REDUCING = tf("C05", "Equations that reduce to the standard forms");
const POLAR = tf("C06", "Polar coordinates");
const SINE_RULE = tf("C07", "The sine rule");
const COSINE_RULE = tf("C08", "The cosine rule");
const PROJECTION = tf("C09", "The projection rule");
const HALF_ANGLE = tf("C10", "Half-angle formulae and area");
const TRIANGLE_PROOFS = tf("C11", "Proving triangle identities");
export const PRINCIPAL_VALUES = tf("C12", "Principal values of inverse functions");
const INVERSE_OF_FUNCTION = tf("C13", "sin⁻¹(sin x) and its relatives");
const INVERSE_PROPERTIES = tf("C14", "Properties of inverse functions");
const INVERSE_EQUATIONS = tf("C15", "Equations in inverse functions");
const IN_CIRCUM = tf("C16", "Inradius and circumradius");

const SKILLS: ChapterMap["skills"] = {
  "hscmtf-principal": [PRINCIPAL],
  "hscmtf-general": [GENERAL_SIN, GENERAL_COS_TAN],
  "hscmtf-combine": [REDUCING],
  "hscmtf-factorise": [REDUCING, SQUARED],
  "hscmtf-polar-to-cartesian": [POLAR],
  "hscmtf-cartesian-to-polar": [POLAR],
  "hscmtf-sine-rule": [SINE_RULE, IN_CIRCUM],
  "hscmtf-cosine-rule": [COSINE_RULE],
  "hscmtf-projection-rule": [PROJECTION],
  "hscmtf-half-angle": [HALF_ANGLE],
  "hscmtf-napier": [HALF_ANGLE, TRIANGLE_PROOFS],
  "hscmtf-sine-proofs": [TRIANGLE_PROOFS, SINE_RULE],
  "hscmtf-cosine-proofs": [TRIANGLE_PROOFS, COSINE_RULE, PROJECTION],
  "hscmtf-branches": [PRINCIPAL_VALUES],
  "hscmtf-inverse-of-ratio": [PRINCIPAL_VALUES, INVERSE_OF_FUNCTION],
  "hscmtf-negatives-complements": [INVERSE_PROPERTIES],
  "hscmtf-tan-addition": [INVERSE_PROPERTIES],
  "hscmtf-converting": [INVERSE_PROPERTIES],
  "hscmtf-inverse-equations": [INVERSE_EQUATIONS],
};

/** skill <- needs: Class 11 trigonometry -> Class 12, links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: POLAR, needs: POLAR_11 },
  { skill: INVERSE_OF_FUNCTION, needs: RANGE_PERIOD }, // sin⁻¹(sin x) = x only on one period's branch
  { skill: TRIANGLE_PROOFS, needs: SUM_INTO_PRODUCT }, // sin A + sin B in a triangle identity
];

export const TRIGONOMETRIC_FUNCTIONS: ChapterMap = {
  bankChapter: "Trigonometric Functions",
  notes: "trigonometric-functions",
  skills: SKILLS,
  cross: CROSS,
};
