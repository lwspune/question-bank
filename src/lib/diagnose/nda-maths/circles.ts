/**
 * NDA Maths Circles (2026-12-12): Learn's Class 11 "circle" chapter for the equations, Class 9
 * and 10 circle geometry (chords, inscribed angles, tangents) under it, and Class 10 mensuration
 * for the segment areas. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const ci = learnChapter("circle");
const c10 = learnChapter("circle-10");
const c9 = learnChapter("circle-9");

const CENTRE_RADIUS = ci("C01", "Centre–radius form");
const DIAMETER = ci("C02", "Diameter form");
const GENERAL = ci("C03", "The general equation");
const FROM_CONDITIONS = ci("C04", "Finding a circle from conditions");
const TANGENT_AT = ci("C06", "Tangent at a point");
const TANGENCY = ci("C07", "Condition of tangency");
const TWO_CIRCLES = ci("C09", "Two circles and their common tangents");

const TANGENT_RADIUS_10 = c10("C01", "Tangent and radius");
const TOUCHING_10 = c10("C03", "Touching circles");
const INSCRIBED_10 = c10("C05", "Inscribed angle");
const CYCLIC_10 = c10("C06", "Cyclic quadrilateral");
const PERP_CHORD_9 = c9("C01", "Perpendicular from the centre to a chord");
const CIRCUMCIRCLE_9 = c9("C04", "Circumcircle of a triangle");

const DISTANCE_10 = learnChapter("coordinate-geometry-10")("C01", "Distance formula");
const POINT_LINE = learnChapter("straight-line")("C10", "Distance of a point from a line");
const INTERSECTION = learnChapter("straight-line")("C12", "Lines through an intersection");
const BISECTOR_9 = learnChapter("triangles-9")("C06", "Perpendicular bisector and angle bisector theorems");
const HYPOTENUSE_MEDIAN_9 = learnChapter("triangles-9")("C04", "The median on the hypotenuse and the 30-60-90 triangle");
const PYTHAGORAS = learnChapter("pythagoras-10")("C01", "Pythagoras theorem");
const SEGMENT_10 = learnChapter("mensuration-10")("C07", "Area of a segment");
const SECTOR = learnChapter("angle-measurement")("C06", "Area of a sector");

const SKILLS: Record<string, SkillRef[]> = {
  // Equation, centre, radius
  "circ-what-is-a-circle": [CENTRE_RADIUS],
  "circ-general-form": [GENERAL],
  "circ-diameter-form": [DIAMETER],
  "circ-axis-intercepts": [GENERAL, PERP_CHORD_9],
  "circ-perpendicular-from-centre": [PERP_CHORD_9],
  "circ-touching-axes": [TANGENCY, CENTRE_RADIUS],
  "circ-two-circles": [TWO_CIRCLES, TOUCHING_10],
  "circ-through-origin-intercepts": [FROM_CONDITIONS, GENERAL],
  // Circles through given points
  "circ-build-from-diameter-endpoints": [DIAMETER],
  "circ-three-points-general": [FROM_CONDITIONS],
  "circ-centre-radius-from-three-points": [FROM_CONDITIONS, GENERAL],
  "circ-centre-on-a-line": [FROM_CONDITIONS, BISECTOR_9],
  "circ-concyclicity-test": [FROM_CONDITIONS, CYCLIC_10],
  "circ-family-through-chord": [FROM_CONDITIONS, INTERSECTION],
  "circ-right-triangle-circumcentre": [CIRCUMCIRCLE_9, HYPOTENUSE_MEDIAN_9],
  // Inscribed geometry, tangents, segments
  "circ-inscribed-angle": [INSCRIBED_10],
  "circ-contact-points-on-axes": [TANGENCY],
  "circ-inscribed-square": [CENTRE_RADIUS, PYTHAGORAS],
  "circ-tangent-normal": [TANGENT_AT],
  "circ-segment-areas": [SEGMENT_10, SECTOR],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: CENTRE_RADIUS, needs: DISTANCE_10 },
  { skill: DIAMETER, needs: INSCRIBED_10 }, // the angle in a semicircle
  { skill: TANGENT_AT, needs: TANGENT_RADIUS_10 },
  { skill: TANGENCY, needs: POINT_LINE },
  { skill: TWO_CIRCLES, needs: TOUCHING_10 },
  { skill: CIRCUMCIRCLE_9, needs: BISECTOR_9 },
];

export const CIRCLES: ChapterMap = {
  bankChapter: "Circles",
  notes: "circles",
  skills: SKILLS,
  cross: CROSS,
};
