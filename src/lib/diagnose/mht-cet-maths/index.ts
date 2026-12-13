/**
 * "Find what's missing" over MHT-CET Maths: one map per bank chapter, only where MHT-CET's own Learn
 * course has lessons (owner, 2026-12-13); Probability Distribution and Measures of Dispersion wait.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { APPLICATIONS_OF_DEFINITE_INTEGRAL } from "./applications-of-definite-integral";
import { APPLICATIONS_OF_DERIVATIVE } from "./applications-of-derivative";
import { BINOMIAL_DISTRIBUTION } from "./binomial-distribution";
import { COMPLEX_NUMBERS } from "./complex-numbers";
import { DEFINITE_INTEGRATION } from "./definite-integration";
import { DETERMINANTS_MATRICES } from "./determinants-matrices";
import { DIFFERENTIAL_EQUATIONS } from "./differential-equations";
import { DIFFERENTIATION } from "./differentiation";
import { INDEFINITE_INTEGRATION } from "./indefinite-integration";
import { LINE_AND_PLANE } from "./line-and-plane";
import { LINEAR_PROGRAMMING } from "./linear-programming";
import { LIMITS } from "./limits";
import { MATHEMATICAL_LOGIC } from "./mathematical-logic";
import { PERMUTATIONS_COMBINATIONS } from "./permutations-combinations";
import { SETS_RELATIONS_FUNCTIONS } from "./sets-relations-functions";
import { CIRCLE } from "./circle";
import { CONIC_SECTIONS } from "./conic-sections";
import { PAIR_OF_STRAIGHT_LINES } from "./pair-of-straight-lines";
import { STRAIGHT_LINE } from "./straight-line";
import { TRIGONOMETRIC_FUNCTIONS } from "./trigonometric-functions";
import { TRIGONOMETRY_II } from "./trigonometry-ii";
import { VECTORS } from "./vectors";

export const MHT_CET_MATHS_MAPS: readonly ChapterMap[] = [
  TRIGONOMETRIC_FUNCTIONS,
  TRIGONOMETRY_II,
  STRAIGHT_LINE,
  CIRCLE,
  CONIC_SECTIONS,
  PAIR_OF_STRAIGHT_LINES,
  COMPLEX_NUMBERS,
  PERMUTATIONS_COMBINATIONS,
  SETS_RELATIONS_FUNCTIONS,
  LIMITS,
  MATHEMATICAL_LOGIC,
  DETERMINANTS_MATRICES,
  VECTORS,
  LINE_AND_PLANE,
  LINEAR_PROGRAMMING,
  BINOMIAL_DISTRIBUTION,
  DIFFERENTIATION,
  APPLICATIONS_OF_DERIVATIVE,
  INDEFINITE_INTEGRATION,
  DEFINITE_INTEGRATION,
  APPLICATIONS_OF_DEFINITE_INTEGRAL,
  DIFFERENTIAL_EQUATIONS,
];

export const MHT_CET_MATHS = configFromMaps(MHT_CET_MATHS_MAPS, { exam: "MHT-CET", subject: "Maths" }, ["mht-cet-maths"]);
