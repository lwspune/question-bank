/**
 * NDA Maths Application of Derivatives (2026-12-12): Learn's "application-of-derivatives"
 * chapter, on the derivatives themselves, straight lines (tangents, angle between curves),
 * mensuration (optimising solids) and AM-GM. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const ad = learnChapter("application-of-derivatives");

const TANGENT_NORMAL = ad("C01", "Tangent and normal at a point");
const GIVEN_SLOPE = ad("C02", "Tangents with a given slope");
const RATE = ad("C03", "Derivative as a rate of change");
const RELATED_RATES = ad("C04", "Related rates");
const APPROXIMATIONS = ad("C05", "Approximations");
const INCREASING = ad("C08", "Increasing and decreasing functions");
const LOCAL_EXTREMA = ad("C09", "Local maxima and minima");
const WORD_PROBLEMS = ad("C10", "Greatest and least values in problems");
const CURVE_ANGLE = ad("C11", "Angle between two curves");
const ABSOLUTE = ad("C12", "Absolute maximum and minimum on a closed interval");

const STANDARD = learnChapter("differentiation")("C03", "Standard derivatives");
const HIGHER = learnChapter("differentiation-12")("C10", "Second and higher derivatives");
const POINT_SLOPE = learnChapter("straight-line")("C05", "Point–slope and two-point forms");
const LINE_ANGLE = learnChapter("straight-line")("C09", "Angle between two lines");
const DISCRIMINANT = learnChapter("quadratic-equations")("C02", "The discriminant and the nature of roots");
const SOLIDS_10 = learnChapter("mensuration-10")("C01", "Surface area and volume of solids");
const A_SIN_B_COS = learnChapter("compound-and-multiple-angles")("C11", "Greatest and least values of a sin θ + b cos θ");
const MEANS = learnChapter("sequences-and-series")("C10", "A.M., G.M. and H.M.");

const SKILLS: Record<string, SkillRef[]> = {
  "aod-tangents-normals": [TANGENT_NORMAL, GIVEN_SLOPE],
  "aod-rate-approximation": [RATE, RELATED_RATES, APPROXIMATIONS],
  "aod-increasing-decreasing": [INCREASING],
  "aod-maxima-minima": [LOCAL_EXTREMA],
  "aod-absolute-extrema": [ABSOLUTE],
  "aod-extrema-conditions": [LOCAL_EXTREMA, DISCRIMINANT],
  "aod-optimisation-method": [WORD_PROBLEMS],
  "aod-geometric-optimisation": [WORD_PROBLEMS, SOLIDS_10],
  "aod-trig-max-without-calculus": [A_SIN_B_COS],
  "aod-am-gm-shortcut": [MEANS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: TANGENT_NORMAL, needs: STANDARD },
  { skill: TANGENT_NORMAL, needs: POINT_SLOPE },
  { skill: RATE, needs: STANDARD },
  { skill: INCREASING, needs: STANDARD },
  { skill: LOCAL_EXTREMA, needs: HIGHER },
  { skill: CURVE_ANGLE, needs: LINE_ANGLE },
];

export const APPLICATION_OF_DERIVATIVES: ChapterMap = {
  bankChapter: "Application of Derivatives",
  notes: "application-of-derivatives",
  skills: SKILLS,
  cross: CROSS,
};
