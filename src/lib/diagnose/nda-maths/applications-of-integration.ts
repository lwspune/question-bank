/**
 * NDA Maths Applications of Integration (2026-12-12): Learn's
 * "application-of-definite-integration" chapter, on definite integrals, the conics and circles
 * whose areas it finds, and solving for where two curves meet. Shape: pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const ai = learnChapter("application-of-definite-integration");

const X_AXIS = ai("C01", "Area between a curve and the X-axis");
const Y_AXIS = ai("C02", "Area between a curve and the Y-axis");
const STANDARD_AREAS = ai("C03", "Areas of circles, ellipses and parabolas");
const TWO_CURVES = ai("C04", "Area between two curves");

const FTC = learnChapter("definite-integration")("C02", "The fundamental theorem of integral calculus");
const ODD_EVEN = learnChapter("definite-integration")("C07", "Odd and even functions, and the 2a property");
const MODULUS = learnChapter("functions")("C05", "Modulus and signum");
const FLOOR = learnChapter("functions")("C06", "Greatest integer and fractional part");
const PARABOLA = learnChapter("conic-sections")("C02", "The parabola y² = 4ax");
const OTHER_PARABOLAS = learnChapter("conic-sections")("C03", "The other three parabolas");
const ELLIPSE = learnChapter("conic-sections")("C06", "The ellipse x²/a² + y²/b² = 1");
const CENTRE_RADIUS = learnChapter("circle")("C01", "Centre–radius form");
const SEGMENT_10 = learnChapter("mensuration-10")("C07", "Area of a segment");
const SOLVING_QUADRATIC = learnChapter("quadratic-equations")("C01", "Solving a quadratic equation");

const SKILLS: Record<string, SkillRef[]> = {
  // Area bounded by a curve, lines and axes
  "aoi-integral-as-signed-area": [X_AXIS, FTC],
  "aoi-area-under-curve": [X_AXIS, Y_AXIS],
  "aoi-below-axis-and-symmetry": [X_AXIS, ODD_EVEN],
  "aoi-modulus-and-linear-regions": [TWO_CURVES, MODULUS],
  "aoi-parabola-latus-rectum-area": [STANDARD_AREAS, PARABOLA],
  "aoi-step-and-piecewise-area": [X_AXIS, FLOOR],
  "aoi-circular-segment-area": [STANDARD_AREAS, SEGMENT_10],
  // Area between two curves
  "aoi-intersection-points": [TWO_CURVES, SOLVING_QUADRATIC],
  "aoi-top-minus-bottom": [TWO_CURVES],
  "aoi-curve-and-line-region": [TWO_CURVES, OTHER_PARABOLAS],
  "aoi-composite-subtractive-regions": [TWO_CURVES, STANDARD_AREAS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: X_AXIS, needs: FTC },
  { skill: STANDARD_AREAS, needs: ELLIPSE },
  { skill: STANDARD_AREAS, needs: CENTRE_RADIUS },
  { skill: TWO_CURVES, needs: SOLVING_QUADRATIC },
];

export const APPLICATIONS_OF_INTEGRATION: ChapterMap = {
  bankChapter: "Applications of Integration",
  notes: "applications-of-integration",
  skills: SKILLS,
  cross: CROSS,
};
