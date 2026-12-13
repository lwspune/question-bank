/**
 * MHT-CET Maths Applications of Derivative: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { APPROXIMATIONS, PRODUCT, QUOTIENT, STANDARD, TANGENT } from "./differentiation";
import { REVERSE } from "./indefinite-integration";
import { DISTANCE } from "./straight-line";
import { GREATEST_LEAST } from "./trigonometry-ii";

const aod = learnChapter("application-of-derivatives");
const GIVEN_SLOPE = aod("C02", "Tangents with a given slope");
const RATE = aod("C03", "Derivative as a rate of change");
const RELATED = aod("C04", "Related rates");
const ROLLE = aod("C06", "Rolle's theorem");
const LMVT = aod("C07", "Lagrange's mean value theorem");
const MONOTONIC = aod("C08", "Increasing and decreasing functions");
const LOCAL = aod("C09", "Local maxima and minima");
const GREATEST = aod("C10", "Greatest and least values in problems");
const ANGLE_CURVES = aod("C11", "Angle between two curves");
const ABSOLUTE = aod("C12", "Absolute maximum and minimum on a closed interval");

export const APPLICATIONS_OF_DERIVATIVE: ChapterMap = {
  bankChapter: "Applications of Derivative",
  notes: "applications-of-derivative",
  skills: {
    "cetaod-slope-of-curve": [TANGENT],
    "cetaod-tangent-normal-line": [TANGENT],
    "cetaod-tangent-parallel-to-axes": [GIVEN_SLOPE],
    "cetaod-tangent-at-special-point": [TANGENT],
    "cetaod-parametric-tangent-normal": [TANGENT, STANDARD],
    "cetaod-normal-parallel-to-line": [GIVEN_SLOPE],
    "cetaod-curve-fitting": [TANGENT],
    "cetaod-tangent-given-solve-params": [GIVEN_SLOPE, TANGENT],
    "cetaod-lengths-intercepts-fixed-point": [TANGENT],
    "cetaod-slopes-at-intersection": [TANGENT],
    "cetaod-angle-between-curves": [ANGLE_CURVES],
    "cetaod-curve-meets-axis-angle": [ANGLE_CURVES, TANGENT],
    "cetaod-orthogonal-intersection": [ANGLE_CURVES],
    "cetaod-shortest-distance-parallel-tangent": [GIVEN_SLOPE, DISTANCE],
    "cetaod-linear-approximation": [APPROXIMATIONS],
    "cetaod-roots-and-powers": [APPROXIMATIONS],
    "cetaod-trig-approximation": [APPROXIMATIONS],
    "cetaod-log-exp-approximation": [APPROXIMATIONS],
    "cetaod-polynomial-approximation": [APPROXIMATIONS],
    "cetaod-rate-chain-foundation": [RATE],
    "cetaod-related-rates-circle-sphere-square": [RELATED],
    "cetaod-related-rates-cone-bowl-cylinder": [RELATED],
    "cetaod-ladder-sliding-rod": [RELATED],
    "cetaod-point-moving-on-curve": [RELATED, RATE],
    "cetaod-rectilinear-motion": [RATE],
    "cetaod-integrate-rate-back": [RATE, REVERSE],
    "cetaod-sign-chart-monotonicity": [MONOTONIC],
    "cetaod-polynomial-factored-derivative": [MONOTONIC],
    "cetaod-discriminant-strictly-monotonic": [MONOTONIC],
    "cetaod-rational-quotient-adbc": [MONOTONIC, QUOTIENT],
    "cetaod-exp-log-sign-analysis": [MONOTONIC, PRODUCT],
    "cetaod-trig-monotonicity-single-sinusoid": [MONOTONIC, GREATEST_LEAST],
    "cetaod-critical-points": [LOCAL],
    "cetaod-first-derivative-test": [LOCAL],
    "cetaod-second-derivative-test": [LOCAL],
    "cetaod-extreme-value-parameters": [LOCAL],
    "cetaod-absolute-extrema-constrained-set": [ABSOLUTE],
    "cetaod-optimisation-geometry-amgm": [GREATEST],
    "cetaod-optimisation-mensuration": [GREATEST],
    "cetaod-optimisation-economics": [GREATEST],
    "cetaod-trig-rational-extrema": [LOCAL, GREATEST_LEAST],
    "cetaod-rolle-theorem": [ROLLE],
    "cetaod-rolle-find-c": [ROLLE],
    "cetaod-count-c": [ROLLE, LMVT],
    "cetaod-lmvt": [LMVT],
    "cetaod-verify-parameters": [LMVT, ROLLE],
  },
  cross: [],
};
