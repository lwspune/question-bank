/**
 * HSC Mathematics Linear Programming: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { INTERCEPT_FORMS } from "./basics";

const lr = learnChapter("linear-programming");
const BOUNDARY = lr("C01", "Boundary line from intercepts");
const HALF_PLANE = lr("C02", "The half-plane test");
const FEASIBLE = lr("C03", "The feasible region");
const BOUNDED = lr("C04", "Bounded, unbounded or empty");
const CORNER_POINTS = lr("C05", "Corner points");
const CORNER_METHOD = lr("C08", "The corner-point method");
const MINIMUM = lr("C09", "Minimum, negative coefficients, max − min");
const UNBOUNDED_OPTIMUM = lr("C10", "Optimum over an unbounded region");
const INFINITELY_MANY = lr("C11", "Infinitely many optima");
const FORMULATING = lr("C12", "Formulating an LPP");
const END_TO_END = lr("C13", "Solving a word problem end to end");

const SKILLS: ChapterMap["skills"] = {
  "hscmlr-axislines": [BOUNDARY],
  "hscmlr-halfplane": [HALF_PLANE],
  "hscmlr-common": [FEASIBLE],
  "hscmlr-feasible": [FEASIBLE],
  "hscmlr-terms": [FORMULATING],
  "hscmlr-maxprofit": [FORMULATING],
  "hscmlr-mincost": [FORMULATING],
  "hscmlr-formsolve": [END_TO_END],
  "hscmlr-theorems": [CORNER_POINTS, BOUNDED],
  "hscmlr-cornermax": [CORNER_METHOD],
  "hscmlr-cornermin": [MINIMUM, UNBOUNDED_OPTIMUM],
  "hscmlr-special": [INFINITELY_MANY, UNBOUNDED_OPTIMUM],
};

/** skill <- needs: Class 11 Straight Line -> linear programming. */
const CROSS: CrossLink[] = [
  { skill: BOUNDARY, needs: INTERCEPT_FORMS }, // x/a + y/b = 1 gives the two points to draw
];

export const LINEAR_PROGRAMMING: ChapterMap = {
  bankChapter: "Linear Programming",
  notes: "linear-programming",
  skills: SKILLS,
  cross: CROSS,
};
