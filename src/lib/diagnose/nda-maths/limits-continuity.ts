/**
 * NDA Maths Limits & Continuity (2026-12-12): Learn's "limits" and "continuity" chapters. 0/0
 * forms sit on Class 9 factorising and rationalising, trig limits on radians, log limits on the
 * log rules, series limits on the binomial for any index, L'Hôpital on derivatives.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const lm = learnChapter("limits");
const co = learnChapter("continuity");

const ONE_SIDED = lm("C01", "Limits and one-sided limits");
const ALGEBRA = lm("C02", "Algebra of limits and substitution");
const CANCELLING = lm("C03", "Cancelling the common factor");
const RATIONALIZING = lm("C04", "Rationalizing");
const POWER_LIMIT = lm("C05", "The limit of (xⁿ − aⁿ)/(x − a)");
const TRIG_LIMITS = lm("C07", "Trigonometric limits");
const EXP_LIMITS = lm("C08", "Exponential limits");
const LOG_LIMITS = lm("C09", "Logarithmic limits and e");
const SERIES = lm("C10", "Series expansions in limits");
const ONE_POWER_INF = lm("C11", "The 1-to-the-infinity form");

const AT_A_POINT = co("C01", "Continuity at a point");
const LEFT_RIGHT = co("C02", "Continuity from the left and right");
const CONSTANTS = co("C03", "Finding constants for continuity");
const TYPES = co("C04", "Types of discontinuity");

const STANDARD_DERIVATIVES = learnChapter("differentiation")("C03", "Standard derivatives");
const DIFFERENTIABILITY = learnChapter("differentiation")("C02", "Differentiability and continuity");
const MODULUS = learnChapter("functions")("C05", "Modulus and signum");
const FLOOR = learnChapter("functions")("C06", "Greatest integer and fractional part");
const LOG_RULES = learnChapter("functions")("C07", "Logarithm rules");
const FACTORISING_9 = learnChapter("polynomials-9")("C10", "Factorising quadratic polynomials");
const CONJUGATE_9 = learnChapter("real-numbers-9")("C11", "Rationalising with a conjugate");
const RADIANS = learnChapter("angle-measurement")("C03", "Radian measure");
const ANY_INDEX = learnChapter("binomial-theorem")("C08", "Negative or fractional index");

const SKILLS: Record<string, SkillRef[]> = {
  // Evaluating limits
  "lim-foundations": [ONE_SIDED, ALGEBRA],
  "lim-algebraic-zero-over-zero": [CANCELLING, RATIONALIZING, POWER_LIMIT],
  "lim-standard-limits": [TRIG_LIMITS, EXP_LIMITS, LOG_LIMITS],
  "lim-lhopital": [STANDARD_DERIVATIVES, CANCELLING],
  "lim-one-power-infinity": [ONE_POWER_INF],
  // One-sided, floor and modulus limits
  "lim-one-sided": [ONE_SIDED, LEFT_RIGHT],
  "lim-greatest-integer-limits": [ONE_SIDED, FLOOR],
  "lim-absolute-value-limits": [ONE_SIDED, MODULUS],
  // Continuity
  "lim-continuity-definition": [AT_A_POINT],
  "lim-continuity-parameters": [CONSTANTS],
  "lim-discontinuity-types": [TYPES],
  "lim-continuity-vs-differentiability": [DIFFERENTIABILITY, AT_A_POINT],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: AT_A_POINT, needs: ALGEBRA },
  { skill: LEFT_RIGHT, needs: ONE_SIDED },
  { skill: CANCELLING, needs: FACTORISING_9 },
  { skill: RATIONALIZING, needs: CONJUGATE_9 },
  { skill: TRIG_LIMITS, needs: RADIANS },
  { skill: LOG_LIMITS, needs: LOG_RULES },
  { skill: SERIES, needs: ANY_INDEX },
];

export const LIMITS_CONTINUITY: ChapterMap = {
  bankChapter: "Limits & Continuity",
  notes: "limits-continuity",
  skills: SKILLS,
  cross: CROSS,
};
