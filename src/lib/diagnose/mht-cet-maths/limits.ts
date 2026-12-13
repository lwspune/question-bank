/**
 * MHT-CET Maths Limits: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts. The notes chapter also teaches continuity, which MHT-CET's Learn course
 * teaches in Differentiation ("Differentiability and continuity").
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ALLIED_ANGLES, DOUBLE_ANGLES } from "./trigonometry-ii";

const lim = learnChapter("limits");
const ONE_SIDED = lim("C01", "Limits and one-sided limits");
const ALGEBRA = lim("C02", "Algebra of limits and substitution");
const CANCELLING = lim("C03", "Cancelling the common factor");
const RATIONALIZING = lim("C04", "Rationalizing");
const XN_AN = lim("C05", "The limit of (xⁿ − aⁿ)/(x − a)");
const AT_INFINITY = lim("C06", "Limits at infinity");
const TRIGONOMETRIC = lim("C07", "Trigonometric limits");
const EXPONENTIAL = lim("C08", "Exponential limits");
const LOGARITHMIC = lim("C09", "Logarithmic limits and e");
const SERIES = lim("C10", "Series expansions in limits");
const ONE_TO_INFINITY = lim("C11", "The 1-to-the-infinity form");

const diff = learnChapter("differentiation");
export const FIRST_PRINCIPLES = diff("C01", "Derivative from first principles");
export const CONTINUITY = diff("C02", "Differentiability and continuity");

export const LIMITS: ChapterMap = {
  bankChapter: "Limits",
  notes: "limits",
  skills: {
    "cetlim-what-a-limit-says": [ONE_SIDED],
    "cetlim-one-sided-limits": [ONE_SIDED],
    "cetlim-greatest-integer-and-sign-near-a-point": [ONE_SIDED],
    "cetlim-limits-at-infinity": [AT_INFINITY],
    "cetlim-finite-limit-forces-vanishing": [AT_INFINITY],
    "cetlim-infinity-minus-infinity": [AT_INFINITY, RATIONALIZING],
    "cetlim-recognise-zero-by-zero": [ALGEBRA],
    "cetlim-factor-and-cancel": [CANCELLING],
    "cetlim-rationalise": [RATIONALIZING],
    "cetlim-x-n-minus-a-n": [XN_AN],
    "cetlim-derivative-in-disguise": [FIRST_PRINCIPLES, XN_AN],
    "cetlim-finite-limit-forces-numerator-zero": [ALGEBRA, CANCELLING],
    "cetlim-sin-x-over-x": [TRIGONOMETRIC],
    "cetlim-one-minus-cos-family": [TRIGONOMETRIC, DOUBLE_ANGLES],
    "cetlim-identity-before-limit": [TRIGONOMETRIC, ALLIED_ANGLES],
    "cetlim-shift-the-point-to-zero": [TRIGONOMETRIC, ALLIED_ANGLES],
    "cetlim-degrees-not-radians": [TRIGONOMETRIC],
    "cetlim-expand-to-the-needed-order": [SERIES],
    "cetlim-exp-log-standard-limits": [EXPONENTIAL, LOGARITHMIC],
    "cetlim-factorise-exponential-sums": [EXPONENTIAL],
    "cetlim-substitute-t-equals-a-to-the-x": [EXPONENTIAL, CANCELLING],
    "cetlim-composite-exponential-forms": [EXPONENTIAL, SERIES],
    "cetlim-one-to-the-infinity": [ONE_TO_INFINITY],
    "cetlim-zero-power-forms-via-logs": [LOGARITHMIC, ONE_TO_INFINITY],
    "cetlim-three-part-continuity-test": [CONTINUITY, ONE_SIDED],
    "cetlim-define-f-c-as-the-limit": [CONTINUITY, CANCELLING],
    "cetlim-standard-form-products-in-continuity": [TRIGONOMETRIC, EXPONENTIAL, CONTINUITY],
    "cetlim-continuity-at-a-non-zero-point": [CONTINUITY, TRIGONOMETRIC],
    "cetlim-one-to-infinity-in-continuity": [ONE_TO_INFINITY, CONTINUITY],
    "cetlim-parameter-inside-the-function": [TRIGONOMETRIC, EXPONENTIAL],
    "cetlim-one-junction-condition": [CONTINUITY, ONE_SIDED],
    "cetlim-each-side-its-own-tool": [ONE_SIDED, TRIGONOMETRIC, EXPONENTIAL],
    "cetlim-exponential-junctions": [EXPONENTIAL, CONTINUITY],
    "cetlim-two-junctions-linear-system": [CONTINUITY, ONE_SIDED],
    "cetlim-squeeze-x-squared-sin-one-over-x": [CONTINUITY, TRIGONOMETRIC],
    "cetlim-gif-discontinuous-at-integers": [CONTINUITY, ONE_SIDED],
    "cetlim-sign-jumps-modulus-over-itself": [ONE_SIDED, CONTINUITY],
    "cetlim-piecewise-gif-modulus-every-join": [CONTINUITY, ONE_SIDED],
    "cetlim-composite-greatest-integer": [CONTINUITY],
    "cetlim-vanishing-factor-swallows-the-jump": [CONTINUITY, ALGEBRA],
  },
  cross: [],
};
