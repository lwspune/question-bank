/**
 * NDA Maths Inverse Trigonometry (2026-12-12): Learn's "trigonometric-functions-12" C12-C15
 * (principal values, sin⁻¹(sin x), properties, equations), on Trig I's standard values and range
 * and Trig II's sum and double-angle formulas. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const t12 = learnChapter("trigonometric-functions-12");
const tf = learnChapter("trigonometric-functions");
const ca = learnChapter("compound-and-multiple-angles");

const PRINCIPAL_VALUES = t12("C12", "Principal values of inverse functions");
const COMPOSITE = t12("C13", "sin⁻¹(sin x) and its relatives");
const PROPERTIES = t12("C14", "Properties of inverse functions");
const EQUATIONS = t12("C15", "Equations in inverse functions");

const STANDARD_VALUES = tf("C03", "Values at standard angles");
const SIX_FROM_ONE = tf("C06", "All six from one");
const RANGE = tf("C09", "Range and period");
const TAN_SUM = ca("C02", "tan of a sum or difference");
const DOUBLE = ca("C04", "Double angles");
const HALF = ca("C05", "Half angles");
const ELEVATION = learnChapter("heights-and-distances")("C01", "Angles of elevation and depression");

const SKILLS: Record<string, SkillRef[]> = {
  "it-principal-values": [PRINCIPAL_VALUES],
  "it-complementary-identities": [PROPERTIES],
  "it-sum-difference-formulas": [PROPERTIES, TAN_SUM],
  "it-2tan-substitutions": [PROPERTIES, DOUBLE],
  "it-principal-value-of-composite": [COMPOSITE],
  "it-double-half-angle-composite": [COMPOSITE, DOUBLE, HALF],
  "it-converting-to-tangent": [PROPERTIES, SIX_FROM_ONE],
  "it-solving-equations": [EQUATIONS],
  "it-geometric-applications": [ELEVATION, PROPERTIES],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: PRINCIPAL_VALUES, needs: STANDARD_VALUES },
  { skill: PRINCIPAL_VALUES, needs: RANGE },
  { skill: PROPERTIES, needs: TAN_SUM },
];

export const INVERSE_TRIGONOMETRY: ChapterMap = {
  bankChapter: "Inverse Trigonometry",
  notes: "inverse-trigonometry",
  skills: SKILLS,
  cross: CROSS,
};
