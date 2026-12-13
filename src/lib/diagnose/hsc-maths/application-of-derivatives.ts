/**
 * HSC Mathematics Application of Derivatives: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to Differentiation and the Class 11 basics.
 * Shape: ../pilot.ts.
 *
 * NDA Maths already links tangents and normals, rates of change, increasing functions, local
 * extrema and the angle between curves downwards; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { CONTINUITY_ON_INTERVAL, DIFFERENTIABILITY, PARALLEL_PERPENDICULAR, STANDARD_DERIVATIVES } from "./basics";
import { CHAIN, IMPLICIT, PARAMETRIC, SECOND } from "./differentiation";

const ad = learnChapter("application-of-derivatives");
const TANGENT_NORMAL = ad("C01", "Tangent and normal at a point");
const GIVEN_SLOPE = ad("C02", "Tangents with a given slope");
const RATE = ad("C03", "Derivative as a rate of change");
const RELATED = ad("C04", "Related rates");
const APPROXIMATIONS = ad("C05", "Approximations");
const ROLLE = ad("C06", "Rolle's theorem");
const LMVT = ad("C07", "Lagrange's mean value theorem");
const INCREASING = ad("C08", "Increasing and decreasing functions");
const LOCAL_EXTREMA = ad("C09", "Local maxima and minima");
const OPTIMISATION = ad("C10", "Greatest and least values in problems");

const SKILLS: ChapterMap["skills"] = {
  "hscmad-equations": [TANGENT_NORMAL],
  "hscmad-implicit": [TANGENT_NORMAL, IMPLICIT, PARAMETRIC],
  "hscmad-parallel": [GIVEN_SLOPE],
  "hscmad-growth": [RATE],
  "hscmad-vessels": [RELATED],
  "hscmad-related": [RELATED],
  "hscmad-velocity": [RATE],
  "hscmad-acceleration": [RATE, SECOND],
  "hscmad-powers": [APPROXIMATIONS],
  "hscmad-trig": [APPROXIMATIONS],
  "hscmad-explog": [APPROXIMATIONS],
  "hscmad-conditions": [ROLLE],
  "hscmad-verify": [ROLLE],
  "hscmad-unknowns": [ROLLE],
  "hscmad-lmvt": [LMVT],
  "hscmad-chord": [LMVT],
  "hscmad-sign": [INCREASING],
  "hscmad-intervals": [INCREASING],
  "hscmad-first": [LOCAL_EXTREMA],
  "hscmad-second": [LOCAL_EXTREMA, SECOND],
  "hscmad-plane": [OPTIMISATION],
  "hscmad-solids": [OPTIMISATION],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: GIVEN_SLOPE, needs: PARALLEL_PERPENDICULAR },
  { skill: RELATED, needs: CHAIN }, // dV/dt = dV/dr · dr/dt
  { skill: APPROXIMATIONS, needs: STANDARD_DERIVATIVES },
  { skill: ROLLE, needs: CONTINUITY_ON_INTERVAL },
  { skill: ROLLE, needs: DIFFERENTIABILITY },
];

export const APPLICATION_OF_DERIVATIVES: ChapterMap = {
  bankChapter: "Application of Derivatives",
  notes: "application-of-derivatives",
  skills: SKILLS,
  cross: CROSS,
};
