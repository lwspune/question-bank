/**
 * NDA Maths Trigonometric Equations (2026-12-12): Learn's Class 12 "trigonometric-functions-12"
 * C01-C05 (principal and general solutions), on Trig I (range, quadrants) and Trig II (sum,
 * double angle, a sin θ + b cos θ). Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const t12 = learnChapter("trigonometric-functions-12");
const tf = learnChapter("trigonometric-functions");
const ca = learnChapter("compound-and-multiple-angles");

const PRINCIPAL = t12("C01", "Principal solutions");
const SIN_GENERAL = t12("C02", "General solution of sin θ = sin α");
const COS_TAN_GENERAL = t12("C03", "General solutions of cos θ and tan θ");
const SQUARED = t12("C04", "Equations in sin²θ, cos²θ, tan²θ");
const REDUCE = t12("C05", "Equations that reduce to the standard forms");

const LARGE_NEGATIVE = tf("C04", "Large and negative angles");
const FUNDAMENTAL = tf("C05", "The fundamental identities");
const RANGE = tf("C09", "Range and period");
const TAN_SUM = ca("C02", "tan of a sum or difference");
const DOUBLE = ca("C04", "Double angles");
const SUM_TO_PRODUCT = ca("C08", "Sum into product");
const A_SIN_B_COS = ca("C11", "Greatest and least values of a sin θ + b cos θ");
const SUM_PRODUCT_ROOTS = learnChapter("quadratic-equations")("C03", "Sum and product of the roots");
const LOG_RULES = learnChapter("functions")("C07", "Logarithm rules");

const SKILLS: Record<string, SkillRef[]> = {
  "te-general-solution-formulas": [SIN_GENERAL, COS_TAN_GENERAL],
  "te-reducing-and-solving": [REDUCE, SQUARED],
  "te-counting-solutions": [SIN_GENERAL, COS_TAN_GENERAL, RANGE],
  "te-range-and-existence": [RANGE, A_SIN_B_COS],
  "te-trig-roots-vieta": [SUM_PRODUCT_ROOTS, FUNDAMENTAL],
  "te-product-and-sum-forms": [TAN_SUM, SUM_TO_PRODUCT],
  "te-logarithmic-and-misc": [REDUCE, LOG_RULES],
  "te-simultaneous-equations": [SIN_GENERAL, COS_TAN_GENERAL],
  "te-combined-system-reduction": [REDUCE, DOUBLE],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: PRINCIPAL, needs: LARGE_NEGATIVE },
  { skill: SQUARED, needs: FUNDAMENTAL },
  { skill: REDUCE, needs: A_SIN_B_COS },
];

export const TRIGONOMETRIC_EQUATIONS: ChapterMap = {
  bankChapter: "Trigonometric Equations",
  notes: "trigonometric-equations",
  skills: SKILLS,
  cross: CROSS,
};
