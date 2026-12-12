/**
 * NDA Maths Binomial Theorem (2026-12-12): Learn's Class 11 "binomial-theorem", on top of nCr and
 * its properties (every coefficient is an nCr), standard derivatives (coefficient sums by
 * calculus), Class 9 surds (the conjugate trick) and factorials (Legendre's formula).
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const bt = learnChapter("binomial-theorem");
const pc = learnChapter("permutations-and-combinations");

const EXPANDING = bt("C01", "Expanding (a + b)ⁿ");
const GENERAL_TERM = bt("C02", "The general term");
const COEFFICIENT = bt("C03", "Coefficient of a given power");
const INDEPENDENT_TERM = bt("C04", "The term independent of x");
const MIDDLE = bt("C05", "Middle terms");
const COEFFICIENT_SUMS = bt("C06", "Sums of binomial coefficients");
const EVALUATING = bt("C07", "Expanding to evaluate numbers");
const GENERAL_INDEX = bt("C08", "Negative or fractional index");
const REMAINDERS = bt("C10", "Remainders and integer parts");
const SUMS_BY_CALCULUS = bt("C11", "Coefficient sums by calculus");

const NCR = pc("C09", "Combinations: nCr");
const NCR_RULES = pc("C10", "Properties of nCr");
const DIVISORS = pc("C16", "Divisors and factorials");
const STANDARD_DERIVATIVES = learnChapter("differentiation")("C03", "Standard derivatives");
const BINOMIAL_SURDS_9 = learnChapter("real-numbers-9")("C09", "Multiplying binomial surds");

const SKILLS: Record<string, SkillRef[]> = {
  // Coefficients and specific terms
  "bt-theorem-general-term": [EXPANDING, GENERAL_TERM],
  "bt-binomial-coefficients": [NCR, NCR_RULES],
  "bt-specific-term-coefficient": [COEFFICIENT],
  "bt-middle-term": [MIDDLE],
  "bt-term-independent-of-x": [INDEPENDENT_TERM],
  "bt-coefficient-conditions": [COEFFICIENT, NCR_RULES],
  "bt-counting-terms-products": [EXPANDING],
  "bt-rational-and-general-index": [GENERAL_TERM, GENERAL_INDEX],
  // Sums of binomial coefficients
  "bt-sum-of-all-coefficients": [COEFFICIENT_SUMS],
  "bt-odd-even-alternating-sums": [COEFFICIENT_SUMS],
  "bt-weighted-sums-differentiation": [SUMS_BY_CALCULUS],
  "bt-coefficient-identities-pascal": [NCR_RULES, COEFFICIENT_SUMS],
  // Integer and fractional parts
  "bt-conjugate-integer-trick": [EVALUATING, REMAINDERS],
  "bt-fractional-part": [REMAINDERS],
  // Remainders and divisibility
  "bt-remainders-via-binomial": [REMAINDERS],
  "bt-legendre-power-in-factorial": [DIVISORS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: EXPANDING, needs: NCR }, // the coefficients are nCr
  { skill: SUMS_BY_CALCULUS, needs: STANDARD_DERIVATIVES },
  { skill: EVALUATING, needs: BINOMIAL_SURDS_9 }, // (a + √b)ⁿ ± (a − √b)ⁿ
];

export const BINOMIAL_THEOREM: ChapterMap = {
  bankChapter: "Binomial Theorem",
  notes: "binomial-theorem",
  skills: SKILLS,
  cross: CROSS,
};
