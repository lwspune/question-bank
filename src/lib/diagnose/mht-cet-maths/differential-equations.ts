/**
 * MHT-CET Maths Differential Equations: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { PRODUCT, QUOTIENT } from "./differentiation";
import { QUADRATIC_FORMS, REVERSE, SUBSTITUTION } from "./indefinite-integration";

const de = learnChapter("differential-equations");
const ORDER_DEGREE = de("C01", "Order and degree");
const FORMING = de("C02", "Forming a differential equation");
const SOLUTIONS = de("C03", "General and particular solutions");
const SEPARABLE = de("C04", "Variables separable");
const REDUCING = de("C05", "Reducing to variables separable");
const HOMOGENEOUS = de("C06", "Homogeneous equations");
const LINEAR = de("C07", "Linear differential equations");
const GROWTH = de("C08", "Growth and decay");
const COOLING = de("C09", "Cooling, curves and other models");
const REDUCIBLE_LINEAR = de("C10", "Equations reducible to linear");

export const DIFFERENTIAL_EQUATIONS: ChapterMap = {
  bankChapter: "Differential Equations",
  notes: "differential-equations",
  skills: {
    "cetde-de-terminology": [ORDER_DEGREE],
    "cetde-order": [ORDER_DEGREE],
    "cetde-degree-clear-radicals": [ORDER_DEGREE],
    "cetde-degree-undefined": [ORDER_DEGREE],
    "cetde-collapse-constants": [FORMING, ORDER_DEGREE],
    "cetde-formation-rule": [FORMING],
    "cetde-form-curve-family": [FORMING],
    "cetde-geometric-families": [FORMING],
    "cetde-verify-solution": [SOLUTIONS],
    "cetde-separate-integrate": [SEPARABLE],
    "cetde-separable-basic": [SEPARABLE],
    "cetde-particular-ic": [SOLUTIONS, SEPARABLE],
    "cetde-exponential-disguise": [SEPARABLE],
    "cetde-trig-product": [SEPARABLE],
    "cetde-rational-arctan-arcsin": [SEPARABLE, QUADRATIC_FORMS],
    "cetde-direct-integration": [SEPARABLE, REVERSE],
    "cetde-recognizing-homogeneous": [HOMOGENEOUS],
    "cetde-homogeneous-vx": [HOMOGENEOUS],
    "cetde-worked-homogeneous": [HOMOGENEOUS, SOLUTIONS],
    "cetde-homogeneous-curve-through-point": [HOMOGENEOUS],
    "cetde-reducible-log-form": [HOMOGENEOUS],
    "cetde-reducible-linear-substitution": [REDUCING],
    "cetde-standard-form": [LINEAR],
    "cetde-integrating-factor-solution": [LINEAR],
    "cetde-simple-integrating-factors": [LINEAR],
    "cetde-tricky-integrating-factors": [LINEAR, SUBSTITUTION],
    "cetde-linear-in-x": [LINEAR],
    "cetde-bernoulli": [REDUCIBLE_LINEAR],
    "cetde-exact-grouping": [PRODUCT, QUOTIENT],
    "cetde-modelling-rate": [GROWTH],
    "cetde-exponential-solution": [GROWTH],
    "cetde-population-doubling": [GROWTH],
    "cetde-radioactive-halflife": [GROWTH],
    "cetde-continuous-compounding": [GROWTH],
    "cetde-general-decay-mixed": [GROWTH, COOLING],
    "cetde-special-rate-models": [COOLING, SEPARABLE],
    "cetde-cooling-model": [COOLING],
    "cetde-solving-log-form": [COOLING],
    "cetde-two-stage-cooling": [COOLING],
    "cetde-equal-step-ratio-shortcut": [COOLING, GROWTH],
  },
  cross: [],
};
