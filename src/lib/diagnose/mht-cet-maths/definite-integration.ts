/**
 * MHT-CET Maths Definite Integration: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. The antiderivative techniques come from Indefinite Integration.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { COMPLETING_SQUARE, HALF_TAN, SPECIAL_PARTS, TRIG_POWERS } from "./indefinite-integration";
import { INVERSE_PROPERTIES } from "./trigonometric-functions";

const di = learnChapter("definite-integration");
export const FUNDAMENTAL_THEOREM = di("C02", "The fundamental theorem of integral calculus");
const SUBSTITUTION_LIMITS = di("C03", "Substitution in a definite integral");
const PARTS_LIMITS = di("C04", "Parts and partial fractions with limits");
const BASIC_PROPERTIES = di("C05", "Basic properties and splitting the interval");
const KING = di("C06", "The property f(a + b − x)");
const ODD_EVEN = di("C07", "Odd and even functions, and the 2a property");
const FLOOR_MODULUS = di("C10", "Integrands with [x] and |x|");

export const DEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Definite Integration",
  notes: "definite-integration",
  skills: {
    "cetdi-fundamental-theorem": [FUNDAMENTAL_THEOREM],
    "cetdi-standard-forms-with-limits": [FUNDAMENTAL_THEOREM, COMPLETING_SQUARE],
    "cetdi-substitution-change-the-limits": [SUBSTITUTION_LIMITS],
    "cetdi-by-parts-inverse-trig-and-ex-f-plus-f-prime": [PARTS_LIMITS, SPECIAL_PARTS],
    "cetdi-reduction-tan-n-plus-tan-n-minus-2": [SUBSTITUTION_LIMITS, TRIG_POWERS],
    "cetdi-tan-x-equals-t-with-sec-squared": [SUBSTITUTION_LIMITS, TRIG_POWERS],
    "cetdi-half-angle-and-weierstrass-forms": [SUBSTITUTION_LIMITS, HALF_TAN],
    "cetdi-derivative-pairs-csc-cot-and-one-minus-cos": [SUBSTITUTION_LIMITS],
    "cetdi-sin-plus-cos-and-sin-minus-cos": [SUBSTITUTION_LIMITS, TRIG_POWERS],
    "cetdi-odd-even-test": [ODD_EVEN],
    "cetdi-split-into-odd-and-even-parts": [ODD_EVEN],
    "cetdi-symmetry-under-x-to-one-over-x": [SUBSTITUTION_LIMITS, BASIC_PROPERTIES],
    "cetdi-even-does-not-mean-convergent": [ODD_EVEN, FUNDAMENTAL_THEOREM],
    "cetdi-kings-property-statement": [KING],
    "cetdi-f-over-f-plus-g-family": [KING],
    "cetdi-x-times-f-of-sin-x": [KING],
    "cetdi-functional-symmetry-f-x-equals-f-1-minus-x": [KING, BASIC_PROPERTIES],
    "cetdi-one-over-one-plus-a-to-the-x": [KING, ODD_EVEN],
    "cetdi-inverse-trig-identity-before-reflecting": [KING, INVERSE_PROPERTIES],
    "cetdi-modulus-split-at-the-zero": [FLOOR_MODULUS, BASIC_PROPERTIES],
    "cetdi-greatest-integer-piecewise-constant": [FLOOR_MODULUS],
    "cetdi-piecewise-constant-by-inverse-trig-identity": [BASIC_PROPERTIES, INVERSE_PROPERTIES],
  },
  cross: [],
};
