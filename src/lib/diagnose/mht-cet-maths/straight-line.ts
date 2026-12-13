/**
 * MHT-CET Maths Straight Line: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts. The section formula is taught in Vectors and the concurrency determinant in
 * Determinants and Matrices.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { TAN_SUM } from "./trigonometry-ii";

const sl = learnChapter("straight-line");
export const LOCUS = sl("C01", "Locus and its equation");
const SLOPE = sl("C03", "Inclination and slope");
const PARALLEL_PERPENDICULAR = sl("C04", "Parallel and perpendicular lines");
const POINT_SLOPE = sl("C05", "Point–slope and two-point forms");
const OTHER_FORMS = sl("C06", "Slope–intercept, intercept and normal forms");
const PERPENDICULARS_MEDIANS = sl("C08", "Perpendiculars, medians and altitudes");
export const ANGLE_BETWEEN = sl("C09", "Angle between two lines");
export const DISTANCE = sl("C10", "Distance of a point from a line");
export const PARALLEL_DISTANCE = sl("C11", "Distance between parallel lines");
const INTERSECTION = sl("C12", "Lines through an intersection");
const IMAGE = sl("C13", "Image of a point in a line");
export const TRIANGLE_CENTRES = sl("C14", "Centres of a triangle");

const DETERMINANT_VALUE = learnChapter("determinants-and-matrices")("C01", "Value of a determinant");
const SECTION_FORMULA = learnChapter("vectors")("C04", "Section formula");

export const STRAIGHT_LINE: ChapterMap = {
  bankChapter: "Straight Line",
  notes: "straight-line",
  skills: {
    "cetsl-slope-inclination-parallel-perpendicular": [SLOPE, PARALLEL_PERPENDICULAR],
    "cetsl-angle-between-two-lines": [ANGLE_BETWEEN],
    "cetsl-lines-through-a-point-at-a-given-angle": [ANGLE_BETWEEN, POINT_SLOPE],
    "cetsl-rotation-about-a-point": [SLOPE, POINT_SLOPE, TAN_SUM],
    "cetsl-angle-bisector-and-reflection-of-a-line": [IMAGE, ANGLE_BETWEEN],
    "cetsl-intercept-form-and-area-with-axes": [OTHER_FORMS],
    "cetsl-normal-form": [OTHER_FORMS],
    "cetsl-point-slope-medians-and-parallels": [POINT_SLOPE, PERPENDICULARS_MEDIANS],
    "cetsl-intersection-and-a-line-through-it": [INTERSECTION],
    "cetsl-concurrency-determinant": [INTERSECTION, DETERMINANT_VALUE],
    "cetsl-section-formula-internal-and-external": [SECTION_FORMULA],
    "cetsl-midpoints-rectangles-and-circumcentre": [TRIANGLE_CENTRES, PERPENDICULARS_MEDIANS],
    "cetsl-distance-from-a-point-to-a-line": [DISTANCE],
    "cetsl-distance-between-parallel-lines": [PARALLEL_DISTANCE],
    "cetsl-foot-of-the-perpendicular": [IMAGE, PERPENDICULARS_MEDIANS],
    "cetsl-distance-measured-along-a-direction": [POINT_SLOPE, INTERSECTION],
  },
  cross: [],
};
