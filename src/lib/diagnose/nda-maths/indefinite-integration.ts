/**
 * NDA Maths Indefinite Integration (2026-12-12): Learn's "indefinite-integration" chapter. Each
 * method sits on the derivative it reverses (standard derivatives, chain rule, product rule);
 * completing the square on Class 10, partial fractions on Class 9 factorising.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const ii = learnChapter("indefinite-integration");

const REVERSE = ii("C01", "Integration as the reverse of differentiation");
const REWRITING = ii("C02", "Rewriting before integrating");
const SUBSTITUTION = ii("C03", "Integration by substitution");
const TRIG_POWERS = ii("C04", "Powers and products of trigonometric functions");
const TAN_HALF = ii("C05", "The substitution t = tan(x/2)");
const QUADRATIC_FORMS = ii("C06", "Standard integrals of quadratic forms");
const COMPLETE_SQUARE = ii("C07", "Completing the square");
const LINEAR_OVER_QUADRATIC = ii("C08", "Integrals of (px + q) over a quadratic");
const BY_PARTS = ii("C09", "Integration by parts");
const SPECIAL_PARTS = ii("C10", "Special forms from integration by parts");
const PARTIAL_FRACTIONS = ii("C11", "Integration by partial fractions");

const STANDARD = learnChapter("differentiation")("C03", "Standard derivatives");
const PRODUCT = learnChapter("differentiation")("C05", "The product rule");
const CHAIN = learnChapter("differentiation-12")("C01", "The chain rule");
const LOGARITHMIC = learnChapter("differentiation-12")("C06", "Logarithmic differentiation");
const DOUBLE = learnChapter("compound-and-multiple-angles")("C04", "Double angles");
const COMPLETE_SQUARE_10 = learnChapter("quadratic-equations-10")("C04", "Completing the square");
const FACTORISING_9 = learnChapter("polynomials-9")("C10", "Factorising quadratic polynomials");
const CONJUGATE_9 = learnChapter("real-numbers-9")("C11", "Rationalising with a conjugate");

const SKILLS: Record<string, SkillRef[]> = {
  // Foundations and standard forms
  "antiderivative-and-c": [REVERSE],
  "standard-formula-table": [REVERSE],
  "linearity-term-by-term": [REWRITING],
  "simplify-integrand-first": [REWRITING, DOUBLE],
  "exponential-bases": [REVERSE],
  "complete-the-square-arctan": [COMPLETE_SQUARE, QUADRATIC_FORMS],
  "ex-f-plus-fprime": [SPECIAL_PARTS],
  "cyclic-paired-ex-trig": [SPECIAL_PARTS],
  "antiderivative-properties": [REVERSE],
  "ii-trig-simplification-toolkit": [TRIG_POWERS, DOUBLE],
  // Substitution
  "sub-reverse-chain-rule": [SUBSTITUTION],
  "sub-algebraic-composite": [SUBSTITUTION],
  "sub-fprime-over-f": [SUBSTITUTION],
  "sub-trig-identity": [TRIG_POWERS, TAN_HALF],
  "sub-rationalisation": [REWRITING, CONJUGATE_9],
  "sub-hidden-derivative": [SUBSTITUTION, LOGARITHMIC],
  // By parts
  "byparts-formula-liate": [BY_PARTS],
  "byparts-logarithms": [BY_PARTS],
  "byparts-products-cancellation": [BY_PARTS, SPECIAL_PARTS],
  // Partial fractions
  "pf-decomposition-coverup": [PARTIAL_FRACTIONS],
  "pf-x-xn-plus-1-family": [PARTIAL_FRACTIONS, SUBSTITUTION],
  "pf-substitute-then-decompose": [PARTIAL_FRACTIONS, SUBSTITUTION],
  "pf-numerator-as-denominator-combo": [LINEAR_OVER_QUADRATIC],
};

/** skill <- needs: each method reverses a rule of differentiation. */
const CROSS: CrossLink[] = [
  { skill: REVERSE, needs: STANDARD },
  { skill: SUBSTITUTION, needs: CHAIN },
  { skill: BY_PARTS, needs: PRODUCT },
  { skill: TRIG_POWERS, needs: DOUBLE },
  { skill: COMPLETE_SQUARE, needs: COMPLETE_SQUARE_10 },
  { skill: PARTIAL_FRACTIONS, needs: FACTORISING_9 },
];

export const INDEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Indefinite Integration",
  notes: "indefinite-integration",
  skills: SKILLS,
  cross: CROSS,
};
