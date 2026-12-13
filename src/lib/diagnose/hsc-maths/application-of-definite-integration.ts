/**
 * HSC Mathematics Application of Definite Integration: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links the area under a curve to the fundamental theorem and the circle and
 * ellipse areas to their equations; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { PARABOLA } from "./basics";

const ai = learnChapter("application-of-definite-integration");
const X_AXIS = ai("C01", "Area between a curve and the X-axis");
const Y_AXIS = ai("C02", "Area between a curve and the Y-axis");
const CONIC_AREAS = ai("C03", "Areas of circles, ellipses and parabolas");
const TWO_CURVES = ai("C04", "Area between two curves");

const SKILLS: ChapterMap["skills"] = {
  "hscmai-strip": [X_AXIS],
  "hscmai-yaxis": [Y_AXIS],
  "hscmai-below": [X_AXIS],
  "hscmai-symmetry": [CONIC_AREAS],
  "hscmai-upper-lower": [TWO_CURVES],
  "hscmai-parabolas": [TWO_CURVES],
  "hscmai-strips-y": [Y_AXIS, TWO_CURVES],
  "hscmai-chord": [CONIC_AREAS, TWO_CURVES],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: CONIC_AREAS, needs: PARABOLA },
  { skill: TWO_CURVES, needs: PARABOLA }, // most board regions are a parabola and a line or two parabolas
];

export const APPLICATION_OF_DEFINITE_INTEGRATION: ChapterMap = {
  bankChapter: "Application of Definite Integration",
  notes: "application-of-definite-integration",
  skills: SKILLS,
  cross: CROSS,
};
