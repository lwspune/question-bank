/**
 * "Find what's missing" over NDA Maths: every chapter map the button runs on. Owner, 2026-12-12:
 * the whole subject, mapped chapter by chapter and live in batches, so a chapter's button
 * appears once its map is listed here (tests/diagnose-nda-maths-data.test.ts checks each one).
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { diagnoseVFact } from "../run";
import { THREE_D_GEOMETRY } from "./3d-geometry";
import { APPLICATION_OF_DERIVATIVES } from "./application-of-derivatives";
import { APPLICATIONS_OF_INTEGRATION } from "./applications-of-integration";
import { BINARY_NUMBERS } from "./binary-numbers";
import { BINOMIAL_DISTRIBUTION } from "./binomial-distribution";
import { BINOMIAL_THEOREM } from "./binomial-theorem";
import { CIRCLES } from "./circles";
import { COMPLEX_NUMBERS } from "./complex-numbers";
import { CONICS } from "./conics";
import { DEFINITE_INTEGRATION } from "./definite-integration";
import { DIFFERENTIAL_EQUATIONS } from "./differential-equations";
import { DIFFERENTIATION } from "./differentiation";
import { FUNCTIONS } from "./functions";
import { HEIGHT_DISTANCE } from "./height-distance";
import { INDEFINITE_INTEGRATION } from "./indefinite-integration";
import { INVERSE_TRIGONOMETRY } from "./inverse-trigonometry";
import { LIMITS_CONTINUITY } from "./limits-continuity";
import { LINES } from "./lines";
import { LOGARITHMS } from "./logarithms";
import { MATRICES_DETERMINANTS } from "./matrices-determinants";
import { PERMUTATION_COMBINATION } from "./permutation-combination";
import { PROBABILITY_MAP } from "./probability";
import { PROPERTIES_OF_TRIANGLE } from "./properties-of-triangle";
import { QUADRATIC_EQUATIONS } from "./quadratic-equations";
import { SEQUENCE_SERIES } from "./sequence-series";
import { SETS_RELATIONS } from "./sets-relations";
import { STATISTICS } from "./statistics";
import { TRIGONOMETRIC_EQUATIONS } from "./trigonometric-equations";
import { TRIGONOMETRIC_IDENTITIES } from "./trigonometric-identities";
import { VECTORS } from "./vectors";

export const NDA_MATHS_MAPS: readonly ChapterMap[] = [TRIGONOMETRIC_IDENTITIES, MATRICES_DETERMINANTS, COMPLEX_NUMBERS, SETS_RELATIONS, PROBABILITY_MAP, BINOMIAL_THEOREM, LOGARITHMS, QUADRATIC_EQUATIONS, SEQUENCE_SERIES, PERMUTATION_COMBINATION, STATISTICS, LINES, CIRCLES, CONICS, TRIGONOMETRIC_EQUATIONS, PROPERTIES_OF_TRIANGLE, INVERSE_TRIGONOMETRY, HEIGHT_DISTANCE, FUNCTIONS, LIMITS_CONTINUITY, DIFFERENTIATION, APPLICATION_OF_DERIVATIVES, INDEFINITE_INTEGRATION, DEFINITE_INTEGRATION, APPLICATIONS_OF_INTEGRATION, DIFFERENTIAL_EQUATIONS, VECTORS, THREE_D_GEOMETRY, BINOMIAL_DISTRIBUTION, BINARY_NUMBERS];

export const NDA_MATHS = configFromMaps(NDA_MATHS_MAPS, { exam: "NDA", subject: "Mathematics" }, "nda-maths");

/** V's sentence on the button (CLAUDE.md: V is told about every button a student meets). */
export const DIAGNOSE_V_FACT = diagnoseVFact(NDA_MATHS_MAPS.map((m) => m.bankChapter));
