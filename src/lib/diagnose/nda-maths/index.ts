/**
 * "Find what's missing" over NDA Maths: every chapter map the button runs on. Owner, 2026-12-12:
 * the whole subject, mapped chapter by chapter and live in batches, so a chapter's button
 * appears once its map is listed here (tests/diagnose-nda-maths-data.test.ts checks each one).
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { diagnoseVFact } from "../run";
import { BINOMIAL_THEOREM } from "./binomial-theorem";
import { CIRCLES } from "./circles";
import { COMPLEX_NUMBERS } from "./complex-numbers";
import { CONICS } from "./conics";
import { LINES } from "./lines";
import { LOGARITHMS } from "./logarithms";
import { MATRICES_DETERMINANTS } from "./matrices-determinants";
import { PERMUTATION_COMBINATION } from "./permutation-combination";
import { PROBABILITY_MAP } from "./probability";
import { QUADRATIC_EQUATIONS } from "./quadratic-equations";
import { SEQUENCE_SERIES } from "./sequence-series";
import { SETS_RELATIONS } from "./sets-relations";
import { STATISTICS } from "./statistics";
import { TRIGONOMETRIC_IDENTITIES } from "./trigonometric-identities";

export const NDA_MATHS_MAPS: readonly ChapterMap[] = [TRIGONOMETRIC_IDENTITIES, MATRICES_DETERMINANTS, COMPLEX_NUMBERS, SETS_RELATIONS, PROBABILITY_MAP, BINOMIAL_THEOREM, LOGARITHMS, QUADRATIC_EQUATIONS, SEQUENCE_SERIES, PERMUTATION_COMBINATION, STATISTICS, LINES, CIRCLES, CONICS];

export const NDA_MATHS = configFromMaps(NDA_MATHS_MAPS, { exam: "NDA", subject: "Mathematics" }, "nda-maths");

/** V's sentence on the button (CLAUDE.md: V is told about every button a student meets). */
export const DIAGNOSE_V_FACT = diagnoseVFact(NDA_MATHS_MAPS.map((m) => m.bankChapter));
