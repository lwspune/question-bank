/**
 * MHT-CET Maths Trigonometric Functions: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. Compound angles come from Trigonometry - II.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { DOUBLE_ANGLES, GREATEST_LEAST, SUM_INTO_PRODUCT, TAN_SUM } from "./trigonometry-ii";

const tf = learnChapter("trigonometric-functions-12");
const PRINCIPAL_SOLUTIONS = tf("C01", "Principal solutions");
const GENERAL_SIN = tf("C02", "General solution of sin θ = sin α");
const GENERAL_COS_TAN = tf("C03", "General solutions of cos θ and tan θ");
const SQUARED = tf("C04", "Equations in sin²θ, cos²θ, tan²θ");
const REDUCING = tf("C05", "Equations that reduce to the standard forms");
const SINE_RULE = tf("C07", "The sine rule");
const COSINE_RULE = tf("C08", "The cosine rule");
const PROJECTION = tf("C09", "The projection rule");
const HALF_ANGLE_AREA = tf("C10", "Half-angle formulae and area");
const IDENTITIES = tf("C11", "Proving triangle identities");
export const PRINCIPAL_VALUES = tf("C12", "Principal values of inverse functions");
export const INVERSE_OF = tf("C13", "sin⁻¹(sin x) and its relatives");
export const INVERSE_PROPERTIES = tf("C14", "Properties of inverse functions");
const INVERSE_EQUATIONS = tf("C15", "Equations in inverse functions");
const IN_CIRCUM = tf("C16", "Inradius and circumradius");

export const TRIGONOMETRIC_FUNCTIONS: ChapterMap = {
  bankChapter: "Trigonometric Functions",
  notes: "trigonometric-functions",
  skills: {
    "cettf-general-solutions": [GENERAL_SIN, GENERAL_COS_TAN],
    "cettf-quadratic-in-one-ratio": [REDUCING, SQUARED],
    "cettf-a-cos-plus-b-sin": [REDUCING, GREATEST_LEAST],
    "cettf-factorising-equations": [REDUCING, SUM_INTO_PRODUCT],
    "cettf-range-arguments": [PRINCIPAL_SOLUTIONS, GREATEST_LEAST],
    "cettf-sine-rule": [SINE_RULE, IN_CIRCUM],
    "cettf-cosine-rule": [COSINE_RULE],
    "cettf-cosine-rule-relations": [COSINE_RULE],
    "cettf-projection-rule": [PROJECTION],
    "cettf-half-angle-formulas": [HALF_ANGLE_AREA],
    "cettf-napier-analogy": [IDENTITIES],
    "cettf-half-angle-roots": [HALF_ANGLE_AREA, TAN_SUM],
    "cettf-area-heron": [HALF_ANGLE_AREA, IN_CIRCUM],
    "cettf-principal-values": [PRINCIPAL_VALUES, INVERSE_OF],
    "cettf-ratio-of-inverse": [PRINCIPAL_VALUES, INVERSE_PROPERTIES],
    "cettf-complementary-pairs": [INVERSE_PROPERTIES],
    "cettf-arctan-addition": [INVERSE_PROPERTIES, TAN_SUM],
    "cettf-inverse-substitution": [INVERSE_PROPERTIES, DOUBLE_ANGLES],
    "cettf-telescoping": [INVERSE_PROPERTIES, TAN_SUM],
    "cettf-inverse-equations-complementary": [INVERSE_EQUATIONS, INVERSE_PROPERTIES],
    "cettf-inverse-equations-addition": [INVERSE_EQUATIONS, TAN_SUM],
    "cettf-inverse-equations-conversion": [INVERSE_EQUATIONS, INVERSE_OF],
  },
  cross: [],
};
