/**
 * NDA Maths Differential Equations (2026-12-12): Learn's "differential-equations" chapter, on
 * higher derivatives (order, forming an equation) and the integration it ends in.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const de = learnChapter("differential-equations");

const ORDER_DEGREE = de("C01", "Order and degree");
const FORMING = de("C02", "Forming a differential equation");
const SOLUTIONS = de("C03", "General and particular solutions");
const SEPARABLE = de("C04", "Variables separable");
const REDUCING = de("C05", "Reducing to variables separable");
const HOMOGENEOUS = de("C06", "Homogeneous equations");
const LINEAR = de("C07", "Linear differential equations");
const GROWTH = de("C08", "Growth and decay");
const MODELS = de("C09", "Cooling, curves and other models");
const REDUCIBLE_LINEAR = de("C10", "Equations reducible to linear");

const HIGHER = learnChapter("differentiation-12")("C10", "Second and higher derivatives");
const RELATION = learnChapter("differentiation-12")("C12", "Showing a relation between derivatives");
const REVERSE = learnChapter("indefinite-integration")("C01", "Integration as the reverse of differentiation");
const SPECIAL_PARTS = learnChapter("indefinite-integration")("C10", "Special forms from integration by parts");

const SKILLS: Record<string, SkillRef[]> = {
  "order-and-degree": [ORDER_DEGREE],
  "solutions-and-arbitrary-constants": [SOLUTIONS],
  "forming-ode-by-elimination": [FORMING],
  "matching-ode-to-solution": [FORMING, SOLUTIONS],
  "separable-variables": [SEPARABLE],
  "reducible-by-substitution": [REDUCING, HOMOGENEOUS],
  "linear-equations-integrating-factor": [LINEAR, REDUCIBLE_LINEAR],
  "applications-and-ivp": [GROWTH, MODELS],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: ORDER_DEGREE, needs: HIGHER },
  { skill: FORMING, needs: RELATION },
  { skill: SEPARABLE, needs: REVERSE },
  { skill: LINEAR, needs: SPECIAL_PARTS },
];

export const DIFFERENTIAL_EQUATIONS: ChapterMap = {
  bankChapter: "Differential Equations",
  notes: "differential-equations",
  skills: SKILLS,
  cross: CROSS,
};
