/**
 * MHT-CET Maths Applications of Definite Integral: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FUNDAMENTAL_THEOREM } from "./definite-integration";

const adi = learnChapter("application-of-definite-integration");
const X_AXIS = adi("C01", "Area between a curve and the X-axis");
const Y_AXIS = adi("C02", "Area between a curve and the Y-axis");
const CONICS = adi("C03", "Areas of circles, ellipses and parabolas");
const TWO_CURVES = adi("C04", "Area between two curves");

export const APPLICATIONS_OF_DEFINITE_INTEGRAL: ChapterMap = {
  bankChapter: "Applications of Definite Integral",
  notes: "applications-of-definite-integral",
  skills: {
    "cetadi-area-under-a-curve-definition": [X_AXIS],
    "cetadi-curve-crossing-the-axis": [X_AXIS],
    "cetadi-integrate-in-y-horizontal-strips": [Y_AXIS],
    "cetadi-curve-with-unknown-coefficients": [X_AXIS, FUNDAMENTAL_THEOREM],
    "cetadi-halving-an-area-and-accumulated-change": [X_AXIS, FUNDAMENTAL_THEOREM],
    "cetadi-intersections-then-top-minus-bottom": [TWO_CURVES],
    "cetadi-two-parabolas-and-symmetric-regions": [TWO_CURVES, CONICS],
    "cetadi-horizontal-strips-right-minus-left": [Y_AXIS, TWO_CURVES],
    "cetadi-regions-with-several-boundaries": [TWO_CURVES],
    "cetadi-circle-standard-integral-and-sector": [CONICS],
    "cetadi-circle-segment-cut-by-a-line": [CONICS],
    "cetadi-ellipse-quadrant-minus-triangle": [CONICS],
    "cetadi-hyperbola-and-mixed-regions": [CONICS, TWO_CURVES],
  },
  cross: [],
};
