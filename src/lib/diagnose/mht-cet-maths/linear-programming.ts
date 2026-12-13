/**
 * MHT-CET Maths Linear Programming: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const lpp = learnChapter("linear-programming");
const INTERCEPTS = lpp("C01", "Boundary line from intercepts");
const HALF_PLANE = lpp("C02", "The half-plane test");
const FEASIBLE = lpp("C03", "The feasible region");
const BOUNDED = lpp("C04", "Bounded, unbounded or empty");
const CORNERS = lpp("C05", "Corner points");
const SHADING = lpp("C06", "≥ or ≤ from the shading");
const SYSTEM = lpp("C07", "The system behind a figure");
const METHOD = lpp("C08", "The corner-point method");
const MINIMUM = lpp("C09", "Minimum, negative coefficients, max − min");
const MANY_OPTIMA = lpp("C11", "Infinitely many optima");
const FORMULATING = lpp("C12", "Formulating an LPP");

export const LINEAR_PROGRAMMING: ChapterMap = {
  bankChapter: "Linear Programming",
  notes: "linear-programming",
  skills: {
    "cetlpp-half-plane-test": [HALF_PLANE],
    "cetlpp-bounded-unbounded-empty": [BOUNDED],
    "cetlpp-vertices-of-the-feasible-region": [CORNERS, FEASIBLE],
    "cetlpp-line-from-intercepts": [INTERCEPTS],
    "cetlpp-direction-from-a-test-point": [SHADING],
    "cetlpp-multi-constraint-figures": [SYSTEM, SHADING],
    "cetlpp-corner-point-theorem": [METHOD],
    "cetlpp-corners-from-intersections": [CORNERS, METHOD],
    "cetlpp-minimum-and-difference": [MINIMUM],
    "cetlpp-corners-read-from-a-figure": [METHOD],
    "cetlpp-formulating-an-lpp": [FORMULATING],
    "cetlpp-infinitely-many-optima": [MANY_OPTIMA],
  },
  cross: [],
};
