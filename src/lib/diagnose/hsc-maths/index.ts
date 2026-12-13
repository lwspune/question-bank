/**
 * "Find what's missing" over Maharashtra HSC Class 12 Mathematics (owner, 2026-12-13): every
 * chapter map the button runs on, one file per bank chapter as for HSC Physics and Chemistry. Its
 * basics come from the Maharashtra Class 11 course first (own course first), then any other course
 * that carries them.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { APPLICATION_OF_DEFINITE_INTEGRATION } from "./application-of-definite-integration";
import { APPLICATION_OF_DERIVATIVES } from "./application-of-derivatives";
import { BINOMIAL_DISTRIBUTION } from "./binomial-distribution";
import { DEFINITE_INTEGRATION } from "./definite-integration";
import { DIFFERENTIAL_EQUATIONS } from "./differential-equations";
import { DIFFERENTIATION } from "./differentiation";
import { INDEFINITE_INTEGRATION } from "./indefinite-integration";
import { LINEAR_PROGRAMMING } from "./linear-programming";
import { LINE_AND_PLANES } from "./line-and-planes";
import { MATHEMATICAL_LOGIC } from "./mathematical-logic";
import { MATRICES } from "./matrices";
import { PAIR_OF_STRAIGHT_LINES } from "./pair-of-straight-lines";
import { PROBABILITY_DISTRIBUTIONS } from "./probability-distributions";
import { TRIGONOMETRIC_FUNCTIONS } from "./trigonometric-functions";
import { VECTORS } from "./vectors";

export const HSC_MATHS_MAPS: readonly ChapterMap[] = [
  MATHEMATICAL_LOGIC,
  MATRICES,
  TRIGONOMETRIC_FUNCTIONS,
  PAIR_OF_STRAIGHT_LINES,
  VECTORS,
  LINE_AND_PLANES,
  DIFFERENTIATION,
  APPLICATION_OF_DERIVATIVES,
  INDEFINITE_INTEGRATION,
  DEFINITE_INTEGRATION,
  APPLICATION_OF_DEFINITE_INTEGRATION,
  DIFFERENTIAL_EQUATIONS,
  PROBABILITY_DISTRIBUTIONS,
  BINOMIAL_DISTRIBUTION,
  LINEAR_PROGRAMMING,
];

export const HSC_MATHS = configFromMaps(
  HSC_MATHS_MAPS,
  { exam: "Maharashtra HSC Class 12", subject: "Mathematics" },
  ["mh-hsc-12-maths", "mh-sb-11-maths"],
);
