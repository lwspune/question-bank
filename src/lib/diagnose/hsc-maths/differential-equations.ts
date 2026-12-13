/**
 * HSC Mathematics Differential Equations: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to Integration and the Class 11 basics.
 * Shape: ../pilot.ts.
 *
 * NDA Maths already links order and degree, forming an equation, variables separable and linear
 * equations downwards; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { LOG_RULES, PRODUCT_RULE } from "./basics";
import { SUBSTITUTION } from "./indefinite-integration";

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

const SKILLS: ChapterMap["skills"] = {
  "hscmde-order": [ORDER_DEGREE],
  "hscmde-radical": [ORDER_DEGREE],
  "hscmde-undefined": [ORDER_DEGREE],
  "hscmde-oneconstant": [FORMING],
  "hscmde-twoconstants": [FORMING],
  "hscmde-families": [FORMING],
  "hscmde-statement": [FORMING],
  "hscmde-verify": [SOLUTIONS],
  "hscmde-separable": [SEPARABLE, REDUCING],
  "hscmde-homogeneous": [HOMOGENEOUS],
  "hscmde-linear": [LINEAR, REDUCIBLE_LINEAR],
  "hscmde-growth": [GROWTH],
  "hscmde-cooling": [MODELS],
  "hscmde-rates": [MODELS],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: REDUCING, needs: SUBSTITUTION }, // put ax + by + c = t
  { skill: HOMOGENEOUS, needs: PRODUCT_RULE }, // y = vx gives dy/dx = v + x dv/dx
  { skill: GROWTH, needs: LOG_RULES }, // solving e^(kt) = 2 for k
];

export const DIFFERENTIAL_EQUATIONS: ChapterMap = {
  bankChapter: "Differential Equations",
  notes: "differential-equations",
  skills: SKILLS,
  cross: CROSS,
};
