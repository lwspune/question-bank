/**
 * NDA Maths Lines (2026-12-12): Learn's "straight-line" chapter, on Class 10 co-ordinate geometry
 * (distance, section, slope, centroid) and Class 9 graphs. The area of a triangle is the
 * determinant formula; slope as tan θ needs the standard values. Shape: src/lib/diagnose/pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const sl = learnChapter("straight-line");
const cg10 = learnChapter("coordinate-geometry-10");

const LOCUS = sl("C01", "Locus and its equation");
const SLOPE = sl("C03", "Inclination and slope");
const PARALLEL_PERP = sl("C04", "Parallel and perpendicular lines");
const POINT_SLOPE = sl("C05", "Point–slope and two-point forms");
const INTERCEPT_FORMS = sl("C06", "Slope–intercept, intercept and normal forms");
const GENERAL_FORM = sl("C07", "The general form ax + by + c = 0");
const PERPENDICULARS = sl("C08", "Perpendiculars, medians and altitudes");
const ANGLE = sl("C09", "Angle between two lines");
const POINT_LINE = sl("C10", "Distance of a point from a line");
const PARALLEL_DISTANCE = sl("C11", "Distance between parallel lines");
const INTERSECTION = sl("C12", "Lines through an intersection");
const IMAGE = sl("C13", "Image of a point in a line");
const CENTRES = sl("C14", "Centres of a triangle");

const DISTANCE_10 = cg10("C01", "Distance formula");
const SHAPES_10 = cg10("C04", "Naming shapes from distances");
const SECTION_10 = cg10("C05", "Section formula");
const RATIO_10 = cg10("C06", "Finding the ratio of division");
const CENTROID_10 = cg10("C07", "Centroid of a triangle");
const SLOPE_10 = cg10("C08", "Slope of a line");
const SLOPE_PARALLEL_10 = cg10("C09", "Collinear points and parallel lines by slopes");
const GRAPH_9 = learnChapter("coordinate-geometry-9")("C04", "Graph of a linear equation");

const TRIANGLE_AREA = learnChapter("determinants-and-matrices")("C06", "Area of a triangle and collinearity");
const STANDARD_VALUES = learnChapter("trigonometric-functions")("C03", "Values at standard angles");

const SKILLS: Record<string, SkillRef[]> = {
  // Equations, slope and families
  "lines-slope-and-forms": [SLOPE, POINT_SLOPE, INTERCEPT_FORMS],
  "lines-intercept-form": [INTERCEPT_FORMS],
  "lines-family-and-concurrency": [INTERSECTION],
  "lines-image-reflection": [IMAGE],
  // Distance, section and locus
  "lines-distance-formulas": [DISTANCE_10, POINT_LINE, PARALLEL_DISTANCE],
  "lines-section-formula": [SECTION_10, RATIO_10],
  "lines-locus": [LOCUS],
  // Angle, parallel and perpendicular
  "lines-angle-between": [ANGLE],
  "lines-parallel-perpendicular": [PARALLEL_PERP],
  // Triangles and quadrilaterals
  "lines-area-of-triangle": [TRIANGLE_AREA],
  "lines-triangle-centres": [CENTRES, CENTROID_10],
  "lines-triangle-construction": [PERPENDICULARS, SECTION_10],
  "lines-quadrilaterals": [SHAPES_10, SECTION_10],
};

/** skill <- needs: Class 11 lines on Class 10 co-ordinate geometry and Class 9 graphs. */
const CROSS: CrossLink[] = [
  { skill: SLOPE, needs: SLOPE_10 },
  { skill: SLOPE, needs: STANDARD_VALUES }, // m = tan θ
  { skill: PARALLEL_PERP, needs: SLOPE_PARALLEL_10 },
  { skill: CENTRES, needs: CENTROID_10 },
  { skill: LOCUS, needs: DISTANCE_10 },
  { skill: GENERAL_FORM, needs: GRAPH_9 },
];

export const LINES: ChapterMap = {
  bankChapter: "Lines",
  notes: "lines",
  skills: SKILLS,
  cross: CROSS,
};
