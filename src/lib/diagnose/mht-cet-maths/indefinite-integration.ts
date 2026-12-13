/**
 * MHT-CET Maths Indefinite Integration: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { INVERSE_OF } from "./trigonometric-functions";
import { DOUBLE_ANGLES } from "./trigonometry-ii";

const ii = learnChapter("indefinite-integration");
export const REVERSE = ii("C01", "Integration as the reverse of differentiation");
const REWRITING = ii("C02", "Rewriting before integrating");
export const SUBSTITUTION = ii("C03", "Integration by substitution");
export const TRIG_POWERS = ii("C04", "Powers and products of trigonometric functions");
export const HALF_TAN = ii("C05", "The substitution t = tan(x/2)");
export const QUADRATIC_FORMS = ii("C06", "Standard integrals of quadratic forms");
export const COMPLETING_SQUARE = ii("C07", "Completing the square");
const LINEAR_OVER_QUADRATIC = ii("C08", "Integrals of (px + q) over a quadratic");
const PARTS = ii("C09", "Integration by parts");
export const SPECIAL_PARTS = ii("C10", "Special forms from integration by parts");
const PARTIAL_FRACTIONS = ii("C11", "Integration by partial fractions");

export const INDEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Indefinite Integration",
  notes: "indefinite-integration",
  skills: {
    "antiderivative-and-constant": [REVERSE],
    "standard-formulae-table": [REVERSE],
    "linear-argument-rule": [REVERSE, SUBSTITUTION],
    "algebraic-pre-processing": [REWRITING],
    "boundary-value-problems": [REVERSE],
    "reconstruct-the-function": [REVERSE, SUBSTITUTION],
    "cetii-trig-simplification-toolkit": [REWRITING, DOUBLE_ANGLES],
    "u-substitution-basics": [SUBSTITUTION],
    "f-prime-over-f-log": [SUBSTITUTION],
    "power-of-a-function": [SUBSTITUTION],
    "root-substitutions": [SUBSTITUTION],
    "reciprocal-power-substitution": [SUBSTITUTION],
    "exponential-and-special-subs": [SUBSTITUTION],
    "standard-trig-integrals": [REVERSE, SUBSTITUTION],
    "power-reduction": [TRIG_POWERS],
    "identity-simplification": [REWRITING, TRIG_POWERS],
    "inverse-trig-argument": [REWRITING, INVERSE_OF],
    "weierstrass-half-angle": [HALF_TAN],
    "divide-by-cos-squared": [TRIG_POWERS, QUADRATIC_FORMS],
    "product-of-sines": [TRIG_POWERS, REWRITING],
    "trig-to-partial-fraction": [SUBSTITUTION, PARTIAL_FRACTIONS],
    "fractional-power-tan-trick": [TRIG_POWERS, SUBSTITUTION],
    "linear-combination-numerator": [REWRITING, SUBSTITUTION],
    "standard-quadratic-forms": [QUADRATIC_FORMS],
    "completing-the-square": [COMPLETING_SQUARE],
    "linear-numerator-over-quadratic": [LINEAR_OVER_QUADRATIC],
    "partial-fraction-decomposition": [PARTIAL_FRACTIONS],
    "liate-rule": [PARTS],
    "cyclic-by-parts": [PARTS, SPECIAL_PARTS],
    "ex-f-plus-fprime": [SPECIAL_PARTS],
    "root-quadratic-standard-results": [SPECIAL_PARTS, COMPLETING_SQUARE],
    "tabular-by-parts": [PARTS],
  },
  cross: [],
};
