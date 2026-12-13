/**
 * HSC Mathematics Differentiation: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links the chain rule, exponentials and logarithms, and substitution first
 * downwards; only new links are here. The skills later chapters build on (Application of
 * Derivatives, Indefinite Integration) are exported.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { INVERSE_FUNCTIONS, LOG_RULES, PRODUCT_RULE } from "./basics";
import { PRINCIPAL_VALUES } from "./trigonometric-functions";

const df = learnChapter("differentiation-12");
export const CHAIN = df("C01", "The chain rule");
const EXP_LOG = df("C02", "Chain rule with exponentials and logarithms");
const INVERSE_RULE = df("C03", "Derivative of an inverse function");
export const INVERSE_TRIG = df("C04", "Derivatives of inverse trigonometric functions");
const SUBSTITUTION = df("C05", "Simplifying by substitution first");
const LOG_DIFF = df("C06", "Logarithmic differentiation");
export const IMPLICIT = df("C07", "Implicit differentiation");
export const PARAMETRIC = df("C08", "Parametric functions");
const WRT = df("C09", "Differentiating one function with respect to another");
export const SECOND = df("C10", "Second and higher derivatives");
const SECOND_PARAM = df("C11", "Second derivative of parametric and implicit functions");
const RELATION = df("C12", "Showing a relation between derivatives");

const SKILLS: ChapterMap["skills"] = {
  "hscmdf-chainproof": [CHAIN],
  "hscmdf-chain": [CHAIN],
  "hscmdf-simplify": [EXP_LOG],
  "hscmdf-values": [CHAIN],
  "hscmdf-inverserule": [INVERSE_RULE],
  "hscmdf-inversevalue": [INVERSE_RULE],
  "hscmdf-invtable": [INVERSE_TRIG],
  "hscmdf-trigform": [SUBSTITUTION],
  "hscmdf-substitution": [SUBSTITUTION],
  "hscmdf-split": [SUBSTITUTION],
  "hscmdf-logdiff": [LOG_DIFF],
  "hscmdf-power": [LOG_DIFF],
  "hscmdf-logrules": [EXP_LOG, LOG_RULES],
  "hscmdf-logrelation": [LOG_DIFF, IMPLICIT],
  "hscmdf-implicit": [IMPLICIT],
  "hscmdf-clear": [IMPLICIT],
  "hscmdf-infinite": [IMPLICIT],
  "hscmdf-paramrule": [PARAMETRIC],
  "hscmdf-paramvalue": [PARAMETRIC],
  "hscmdf-paramshow": [PARAMETRIC],
  "hscmdf-wrt": [WRT],
  "hscmdf-wrtsub": [WRT, SUBSTITUTION],
  "hscmdf-second": [SECOND],
  "hscmdf-secondparam": [SECOND_PARAM],
  "hscmdf-relation": [RELATION],
  "hscmdf-nth": [SECOND],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: INVERSE_RULE, needs: INVERSE_FUNCTIONS },
  { skill: INVERSE_TRIG, needs: PRINCIPAL_VALUES },
  { skill: LOG_DIFF, needs: LOG_RULES },
  { skill: IMPLICIT, needs: PRODUCT_RULE }, // d(xy)/dx turns up in nearly every implicit relation
];

export const DIFFERENTIATION: ChapterMap = {
  bankChapter: "Differentiation",
  notes: "differentiation",
  skills: SKILLS,
  cross: CROSS,
};
