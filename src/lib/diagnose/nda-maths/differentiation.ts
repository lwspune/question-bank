/**
 * NDA Maths Differentiation (2026-12-12): Learn's Class 11 "differentiation" (first principles,
 * standard derivatives, product and quotient) and Class 12 "differentiation-12" (chain, implicit,
 * parametric, higher order). Differentiability sits on one-sided continuity, the chain rule on
 * the Class 11 derivatives, inverse-trig simplification on inverse-trig properties.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const d1 = learnChapter("differentiation");
const d2 = learnChapter("differentiation-12");

const FIRST_PRINCIPLES = d1("C01", "Derivative from first principles");
const DIFFERENTIABILITY = d1("C02", "Differentiability and continuity");
const STANDARD = d1("C03", "Standard derivatives");
const PRODUCT = d1("C05", "The product rule");
const QUOTIENT = d1("C06", "The quotient rule");

const CHAIN = d2("C01", "The chain rule");
const CHAIN_EXP_LOG = d2("C02", "Chain rule with exponentials and logarithms");
const INVERSE_FN = d2("C03", "Derivative of an inverse function");
const INVERSE_TRIG = d2("C04", "Derivatives of inverse trigonometric functions");
const SUBSTITUTION = d2("C05", "Simplifying by substitution first");
const LOGARITHMIC = d2("C06", "Logarithmic differentiation");
const IMPLICIT = d2("C07", "Implicit differentiation");
const PARAMETRIC = d2("C08", "Parametric functions");
const WRT_FUNCTION = d2("C09", "Differentiating one function with respect to another");
const HIGHER = d2("C10", "Second and higher derivatives");
const SECOND_PARAMETRIC = d2("C11", "Second derivative of parametric and implicit functions");
const RELATION = d2("C12", "Showing a relation between derivatives");

const LIMIT_ALGEBRA = learnChapter("limits")("C02", "Algebra of limits and substitution");
const LEFT_RIGHT = learnChapter("continuity")("C02", "Continuity from the left and right");
const CONSTANTS = learnChapter("continuity")("C03", "Finding constants for continuity");
const MODULUS = learnChapter("functions")("C05", "Modulus and signum");
const FLOOR = learnChapter("functions")("C06", "Greatest integer and fractional part");
const LOG_RULES = learnChapter("functions")("C07", "Logarithm rules");
const FUNCTIONAL_EQ = learnChapter("functions")("C12", "Functional equations");
const INVERSE_PROPERTIES = learnChapter("trigonometric-functions-12")("C14", "Properties of inverse functions");
const DOUBLE = learnChapter("compound-and-multiple-angles")("C04", "Double angles");

const SKILLS: Record<string, SkillRef[]> = {
  // Core techniques
  "diff-first-principles": [FIRST_PRINCIPLES],
  "diff-standard-derivatives": [STANDARD],
  "diff-product-quotient": [PRODUCT, QUOTIENT],
  "diff-chain-rule": [CHAIN, CHAIN_EXP_LOG],
  "diff-logarithmic": [LOGARITHMIC],
  "diff-derivative-wrt-function": [WRT_FUNCTION],
  "diff-inverse-trig-simplify": [SUBSTITUTION, INVERSE_TRIG],
  "diff-functional-equation": [FIRST_PRINCIPLES, FUNCTIONAL_EQ],
  "diff-trig-simplification-toolkit": [SUBSTITUTION, DOUBLE],
  // Parametric, implicit, higher order
  "diff-implicit": [IMPLICIT],
  "diff-implicit-logarithmic": [LOGARITHMIC, IMPLICIT],
  "diff-parametric": [PARAMETRIC],
  "diff-higher-order": [HIGHER],
  "diff-second-derivative-inverse": [SECOND_PARAMETRIC, INVERSE_FN],
  "diff-proves-differential-equation": [RELATION],
  // Differentiability
  "diff-differentiable-implies-continuous": [DIFFERENTIABILITY],
  "diff-lhd-rhd-test": [DIFFERENTIABILITY, LEFT_RIGHT],
  "diff-modulus-corners": [DIFFERENTIABILITY, MODULUS],
  "diff-greatest-integer": [DIFFERENTIABILITY, FLOOR],
  "diff-parameter-problems": [DIFFERENTIABILITY, CONSTANTS],
  "diff-via-limit-definition": [FIRST_PRINCIPLES],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: FIRST_PRINCIPLES, needs: LIMIT_ALGEBRA },
  { skill: DIFFERENTIABILITY, needs: LEFT_RIGHT },
  { skill: CHAIN, needs: STANDARD },
  { skill: CHAIN_EXP_LOG, needs: LOG_RULES },
  { skill: SUBSTITUTION, needs: INVERSE_PROPERTIES },
];

export const DIFFERENTIATION: ChapterMap = {
  bankChapter: "Differentiation",
  notes: "differentiation",
  skills: SKILLS,
  cross: CROSS,
};
