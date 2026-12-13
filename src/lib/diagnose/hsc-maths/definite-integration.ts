/**
 * HSC Mathematics Definite Integration: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to Indefinite Integration and the Class 11 basics.
 * Shape: ../pilot.ts.
 *
 * NDA Maths already links the limit of a sum, the fundamental theorem, substitution, parts,
 * differentiating an integral and periodic integrands downwards; only new links are here.
 * Probability Distributions builds on the fundamental theorem, so it is exported.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ALLIED_ANGLES } from "./basics";
import { COMPLETING_SQUARE, TAN_HALF } from "./indefinite-integration";

const di = learnChapter("definite-integration");
const LIMIT_OF_SUM = di("C01", "Definite integral as the limit of a sum");
export const FUNDAMENTAL = di("C02", "The fundamental theorem of integral calculus");
const SUBSTITUTION = di("C03", "Substitution in a definite integral");
const PARTS_FRACTIONS = di("C04", "Parts and partial fractions with limits");
const BASIC_PROPERTIES = di("C05", "Basic properties and splitting the interval");
const KINGS = di("C06", "The property f(a + b − x)");
const ODD_EVEN = di("C07", "Odd and even functions, and the 2a property");

const SKILLS: ChapterMap["skills"] = {
  "hscmdi-limit-polynomial": [LIMIT_OF_SUM],
  "hscmdi-limit-exponential": [LIMIT_OF_SUM],
  "hscmdi-fundamental-theorem": [FUNDAMENTAL],
  "hscmdi-trig-identities": [FUNDAMENTAL],
  "hscmdi-substitution": [SUBSTITUTION],
  "hscmdi-standard-forms": [PARTS_FRACTIONS, COMPLETING_SQUARE],
  "hscmdi-trig-forms": [SUBSTITUTION, TAN_HALF],
  "hscmdi-by-parts": [PARTS_FRACTIONS],
  "hscmdi-basic-properties": [BASIC_PROPERTIES],
  "hscmdi-kings": [KINGS],
  "hscmdi-property-seven": [ODD_EVEN],
  "hscmdi-odd-even": [ODD_EVEN],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: KINGS, needs: ALLIED_ANGLES }, // sin(π/2 − x) = cos x is what makes the property pay
];

export const DEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Definite Integration",
  notes: "definite-integration",
  skills: SKILLS,
  cross: CROSS,
};
