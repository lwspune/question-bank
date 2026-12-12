/**
 * NDA Maths Definite Integration (2026-12-12): Learn's "definite-integration" chapter, on the
 * indefinite methods it puts limits on, the chain rule (Leibniz), periodicity, and the modulus
 * and greatest-integer functions. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const di = learnChapter("definite-integration");

const LIMIT_OF_SUM = di("C01", "Definite integral as the limit of a sum");
const FTC = di("C02", "The fundamental theorem of integral calculus");
const SUBSTITUTION = di("C03", "Substitution in a definite integral");
const PARTS_LIMITS = di("C04", "Parts and partial fractions with limits");
const PROPERTIES = di("C05", "Basic properties and splitting the interval");
const KINGS = di("C06", "The property f(a + b − x)");
const ODD_EVEN = di("C07", "Odd and even functions, and the 2a property");
const LEIBNIZ = di("C08", "Differentiating an integral");
const PERIODIC = di("C09", "Periodic integrands");
const FLOOR_ABS = di("C10", "Integrands with [x] and |x|");

const REVERSE = learnChapter("indefinite-integration")("C01", "Integration as the reverse of differentiation");
const II_SUBSTITUTION = learnChapter("indefinite-integration")("C03", "Integration by substitution");
const BY_PARTS = learnChapter("indefinite-integration")("C09", "Integration by parts");
const CHAIN = learnChapter("differentiation-12")("C01", "The chain rule");
const RANGE_PERIOD = learnChapter("trigonometric-functions")("C09", "Range and period");
const POWER_SUMS = learnChapter("sequences-and-series")("C13", "Sums of r, r² and r³");
const MODULUS = learnChapter("functions")("C05", "Modulus and signum");
const FLOOR = learnChapter("functions")("C06", "Greatest integer and fractional part");
const AREA_X_AXIS = learnChapter("application-of-definite-integration")("C01", "Area between a curve and the X-axis");
const AREA_TWO_CURVES = learnChapter("application-of-definite-integration")("C04", "Area between two curves");

const SKILLS: Record<string, SkillRef[]> = {
  "fundamental-theorem": [FTC],
  "periodic-integrals": [PERIODIC],
  "leibniz-rule": [LEIBNIZ],
  "kings-property": [KINGS],
  "symmetry-odd-even": [ODD_EVEN],
  "standard-results-and-reductions": [PROPERTIES, SUBSTITUTION],
  "direct-evaluation": [FTC, SUBSTITUTION, PARTS_LIMITS],
  "integrating-absolute-value": [FLOOR_ABS, MODULUS],
  "integrating-greatest-integer": [FLOOR_ABS, FLOOR],
  "area-under-curves": [AREA_X_AXIS, AREA_TWO_CURVES],
  "integral-function-conditions": [FTC],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: FTC, needs: REVERSE },
  { skill: SUBSTITUTION, needs: II_SUBSTITUTION },
  { skill: PARTS_LIMITS, needs: BY_PARTS },
  { skill: LEIBNIZ, needs: CHAIN },
  { skill: PERIODIC, needs: RANGE_PERIOD },
  { skill: LIMIT_OF_SUM, needs: POWER_SUMS },
];

export const DEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Definite Integration",
  notes: "definite-integration",
  skills: SKILLS,
  cross: CROSS,
};
