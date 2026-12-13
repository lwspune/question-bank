/**
 * MHT-CET Maths Differentiation: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. MHT-CET's Learn course teaches only first principles, continuity,
 * standard derivatives and the sum, product and quotient rules, so the chain-rule, implicit,
 * logarithmic and parametric concepts lean on those, and the inverse-trig ones also on
 * Trigonometric Functions.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { CONTINUITY, FIRST_PRINCIPLES } from "./limits";
import { INVERSE_PROPERTIES, PRINCIPAL_VALUES } from "./trigonometric-functions";
import { DOUBLE_ANGLES, TAN_SUM } from "./trigonometry-ii";

const diff = learnChapter("differentiation");
export const STANDARD = diff("C03", "Standard derivatives");
const SUMS = diff("C04", "Sums and constant multiples");
export const PRODUCT = diff("C05", "The product rule");
export const QUOTIENT = diff("C06", "The quotient rule");

const aod = learnChapter("application-of-derivatives");
export const TANGENT = aod("C01", "Tangent and normal at a point");
export const APPROXIMATIONS = aod("C05", "Approximations");

export const DIFFERENTIATION: ChapterMap = {
  bankChapter: "Differentiation",
  notes: "differentiation",
  skills: {
    "cetdiff-standard-derivatives-rules": [STANDARD, SUMS],
    "cetdiff-chain-rule": [STANDARD],
    "cetdiff-iterated-function-chain": [STANDARD],
    "cetdiff-simplify-before-differentiating": [STANDARD, DOUBLE_ANGLES],
    "cetdiff-linear-approximation": [APPROXIMATIONS, STANDARD],
    "cetdiff-tangent-slope-geometric-meaning": [TANGENT, FIRST_PRINCIPLES],
    "cetdiff-differentiability": [CONTINUITY],
    "cetdiff-trig-simplification-toolkit": [DOUBLE_ANGLES, TAN_SUM],
    "cetdiff-log-diff-method": [STANDARD, PRODUCT],
    "cetdiff-products-quotients-powers": [PRODUCT, QUOTIENT],
    "cetdiff-product-chain-at-zero": [PRODUCT],
    "cetdiff-change-of-base-log": [STANDARD],
    "cetdiff-log-diff-sqrt-quotient": [QUOTIENT, INVERSE_PROPERTIES],
    "cetdiff-implicit-method": [STANDARD, PRODUCT],
    "cetdiff-implicit-log-xy-relations": [PRODUCT, STANDARD],
    "cetdiff-implicit-exponential-relations": [STANDARD, PRODUCT],
    "cetdiff-tan-y-rational": [QUOTIENT, INVERSE_PROPERTIES],
    "cetdiff-prove-the-relation": [STANDARD],
    "cetdiff-self-referential-infinite": [STANDARD],
    "cetdiff-functional-equations": [STANDARD],
    "cetdiff-derivative-of-inverse-function": [STANDARD],
    "cetdiff-inverse-trig-derivatives": [STANDARD, PRINCIPAL_VALUES],
    "cetdiff-inverse-trig-substitution": [INVERSE_PROPERTIES, DOUBLE_ANGLES],
    "cetdiff-inverse-trig-addition-identities": [INVERSE_PROPERTIES],
    "cetdiff-inverse-wrt-inverse": [INVERSE_PROPERTIES, STANDARD],
    "cetdiff-exp-of-inverse-trig": [STANDARD, PRINCIPAL_VALUES],
    "cetdiff-parametric-first-derivative": [STANDARD],
    "cetdiff-parametric-second-derivative": [STANDARD, QUOTIENT],
    "cetdiff-higher-order-relations": [STANDARD, PRODUCT],
    "cetdiff-show-expression-constant": [STANDARD],
    "cetdiff-nth-derivative-standard-results": [STANDARD],
    "cetdiff-wrt-method": [STANDARD],
    "cetdiff-wrt-composite-given-derivatives": [STANDARD],
  },
  cross: [],
};
