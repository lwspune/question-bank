/**
 * HSC Mathematics Pair of Straight Lines: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import {
  ANGLE_BETWEEN_LINES,
  GENERAL_FORM,
  PARALLEL_PERPENDICULAR,
  POINT_LINE_DISTANCE,
  SLOPE,
  TRIANGLE_AREA,
} from "./basics";

const ps = learnChapter("pair-of-straight-lines");
const COMBINED = ps("C01", "Combined equation of two lines");
const SEPARATE = ps("C02", "Separate equations from the combined one");
const SLOPES = ps("C03", "Sum and product of slopes");
const ANGLE = ps("C04", "Angle between the lines");
const PERP_OR_AT_ANGLE = ps("C05", "Pairs perpendicular or at an angle to given lines");
const THIRD_LINE = ps("C06", "Triangles formed with a third line");
const BISECTORS = ps("C07", "Bisectors of the angles between the lines");
const PAIR_TEST = ps("C08", "When a general equation is a pair of lines");
const GENERAL_PROPS = ps("C09", "Angle, parallel pair and point of intersection");

const SKILLS: ChapterMap["skills"] = {
  "hscmps-joint": [COMBINED],
  "hscmps-homogeneous": [SEPARATE],
  "hscmps-slopes": [SLOPES],
  "hscmps-perpendicular": [PERP_OR_AT_ANGLE],
  "hscmps-tan-theta": [ANGLE],
  "hscmps-perp-coincident": [ANGLE],
  "hscmps-angle-with-line": [PERP_OR_AT_ANGLE],
  "hscmps-pair-test": [PAIR_TEST],
  "hscmps-general-props": [GENERAL_PROPS],
  "hscmps-factorise-general": [SEPARATE, GENERAL_PROPS],
  "hscmps-median": [THIRD_LINE],
  "hscmps-bisectors": [BISECTORS],
};

/** skill <- needs: Class 11 Straight Line -> pairs of lines. */
const CROSS: CrossLink[] = [
  { skill: COMBINED, needs: GENERAL_FORM }, // the product of two ax + by + c forms
  { skill: SLOPES, needs: SLOPE },
  { skill: ANGLE, needs: ANGLE_BETWEEN_LINES }, // tan θ = |(m₁ − m₂)/(1 + m₁m₂)|
  { skill: PERP_OR_AT_ANGLE, needs: PARALLEL_PERPENDICULAR },
  { skill: THIRD_LINE, needs: TRIANGLE_AREA },
  { skill: BISECTORS, needs: POINT_LINE_DISTANCE }, // a bisector is equidistant from both lines
];

export const PAIR_OF_STRAIGHT_LINES: ChapterMap = {
  bankChapter: "Pair of Straight Lines",
  notes: "pair-of-straight-lines",
  skills: SKILLS,
  cross: CROSS,
};
