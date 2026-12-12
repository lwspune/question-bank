/**
 * NDA Maths 3D Geometry (2026-12-12): Learn's "introduction-to-3d-geometry" (coordinates,
 * distance, centroid), "line-and-plane" and "sphere", with direction ratios and products from
 * "vectors". Each space formula sits on its plane twin (distance, centroid, point to line, the
 * circle's general equation). Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const g3 = learnChapter("introduction-to-3d-geometry");
const lp = learnChapter("line-and-plane");
const sp = learnChapter("sphere");
const vc = learnChapter("vectors");

const OCTANTS = g3("C01", "Axes, planes and octants");
const DISTANCE_3D = g3("C02", "Distance between two points");
const COLLINEAR_SHAPES = g3("C03", "Collinear points and shapes");
const MIDPOINT_CENTROID = g3("C04", "Mid-point and centroid");
const LOCI = g3("C05", "Loci from distances");

const LINE = lp("C01", "Vector and Cartesian equations of a line");
const LINE_ANGLE = lp("C02", "Angle between two lines");
const PLANE_NORMAL = lp("C06", "Equation of a plane from a normal");
const PLANE_THREE_POINTS = lp("C07", "Plane through three points or containing lines");
const FOOT_INTERCEPTS = lp("C08", "Foot of the perpendicular and intercepts");
const POINT_PLANE = lp("C09", "Distance of a point from a plane");
const PLANE_ANGLES = lp("C10", "Angle between planes, and a line and a plane");
const LINE_IN_PLANE = lp("C11", "A line meeting or lying in a plane");

const SPHERE = sp("C01", "The equation of a sphere");
const SPHERE_CONDITIONS = sp("C02", "A sphere from conditions");

const SECTION = vc("C04", "Section formula");
const DOT = vc("C05", "Dot product and the angle between vectors");
const PROJECTION = vc("C06", "Projection of a vector");
const DIRECTION_COSINES = vc("C07", "Direction cosines and direction ratios");
const CROSS_PRODUCT = vc("C08", "Cross product");

const DISTANCE_10 = learnChapter("coordinate-geometry-10")("C01", "Distance formula");
const CENTROID_10 = learnChapter("coordinate-geometry-10")("C07", "Centroid of a triangle");
const POINT_LINE_2D = learnChapter("straight-line")("C10", "Distance of a point from a line");
const GENERAL_CIRCLE = learnChapter("circle")("C03", "The general equation");
const FUNDAMENTAL = learnChapter("trigonometric-functions")("C05", "The fundamental identities");

const SKILLS: Record<string, SkillRef[]> = {
  // Coordinates, distance, section
  "coordinate-system-octants": [OCTANTS],
  "distance-formula": [DISTANCE_3D],
  "section-formula": [SECTION],
  "midpoint-centroid": [MIDPOINT_CENTROID],
  "collinearity-and-shapes": [COLLINEAR_SHAPES],
  // Direction cosines and ratios
  "dr-dc-fundamentals": [DIRECTION_COSINES],
  "dcs-of-axes-and-special-lines": [DIRECTION_COSINES],
  "dcs-from-a-line": [LINE, DIRECTION_COSINES],
  "angle-between-two-lines": [LINE_ANGLE],
  "perpendicular-parallel-lines": [LINE_ANGLE],
  "projection-on-axis": [PROJECTION, DIRECTION_COSINES],
  "direction-angle-identities": [DIRECTION_COSINES, FUNDAMENTAL],
  // The line in space
  "line-equation-forms": [LINE],
  "point-on-a-line": [LINE],
  "line-meets-coordinate-plane": [LINE, OCTANTS],
  "line-plane-intersection": [LINE_IN_PLANE],
  "line-parallel-or-lying-in-plane": [LINE_IN_PLANE, PLANE_ANGLES],
  // The plane
  "plane-equation-forms": [PLANE_NORMAL],
  "intercept-and-special-planes": [FOOT_INTERCEPTS, PLANE_NORMAL],
  "plane-through-three-points": [PLANE_THREE_POINTS],
  "distance-and-foot-of-perpendicular": [POINT_PLANE, FOOT_INTERCEPTS],
  "angle-between-planes": [PLANE_ANGLES],
  "plane-through-intersection": [PLANE_THREE_POINTS],
  // The sphere
  "sphere-equation-centre-radius": [SPHERE],
  "diameter-form": [SPHERE_CONDITIONS, SPHERE],
  "sphere-from-conditions": [SPHERE_CONDITIONS],
  "sphere-and-plane": [SPHERE_CONDITIONS, POINT_PLANE],
  "sphere-and-axes": [SPHERE],
  "sphere-locus-problems": [LOCI, SPHERE],
};

/** skill <- needs: each space idea on its plane twin or its vector form. */
const CROSS: CrossLink[] = [
  { skill: DISTANCE_3D, needs: DISTANCE_10 },
  { skill: MIDPOINT_CENTROID, needs: CENTROID_10 },
  { skill: LINE, needs: DIRECTION_COSINES },
  { skill: LINE_ANGLE, needs: DOT },
  { skill: PLANE_NORMAL, needs: DOT },
  { skill: PLANE_THREE_POINTS, needs: CROSS_PRODUCT },
  { skill: POINT_PLANE, needs: POINT_LINE_2D },
  { skill: SPHERE, needs: DISTANCE_3D },
  { skill: SPHERE, needs: GENERAL_CIRCLE },
];

export const THREE_D_GEOMETRY: ChapterMap = {
  bankChapter: "3D Geometry",
  notes: "3d-geometry",
  skills: SKILLS,
  cross: CROSS,
};
