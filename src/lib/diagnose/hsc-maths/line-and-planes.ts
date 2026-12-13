/**
 * HSC Mathematics Line and Planes: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to Vectors and the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links the line, the angle between lines, the plane from a normal, the plane
 * through three points and the point-plane distance downwards; only new links are here.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { AREAS_NORMALS, CROSS_PRODUCT, DOT, SCALAR_TRIPLE, VOLUME_COPLANARITY } from "./vectors";

const lp = learnChapter("line-and-plane");
const LINE = lp("C01", "Vector and Cartesian equations of a line");
const LINE_ANGLE = lp("C02", "Angle between two lines");
const POINT_LINE = lp("C03", "Distance of a point from a line");
const SHORTEST = lp("C04", "Shortest distance between two lines");
const INTERSECTING = lp("C05", "Intersecting and coplanar lines");
const PLANE_NORMAL = lp("C06", "Equation of a plane from a normal");
const PLANE_THREE = lp("C07", "Plane through three points or containing lines");
const FOOT_INTERCEPTS = lp("C08", "Foot of the perpendicular and intercepts");
const POINT_PLANE = lp("C09", "Distance of a point from a plane");
const PLANE_ANGLES = lp("C10", "Angle between planes, and a line and a plane");
const LINE_IN_PLANE = lp("C11", "A line meeting or lying in a plane");

const SKILLS: ChapterMap["skills"] = {
  "hscmlp-vector-line": [LINE],
  "hscmlp-cartesian-line": [LINE],
  "hscmlp-perpendicular-line": [LINE, CROSS_PRODUCT],
  "hscmlp-line-angle": [LINE_ANGLE, INTERSECTING],
  "hscmlp-perpendicular-length": [POINT_LINE],
  "hscmlp-foot": [POINT_LINE],
  "hscmlp-skew-distance": [SHORTEST],
  "hscmlp-intersect-test": [INTERSECTING],
  "hscmlp-parallel-distance": [SHORTEST],
  "hscmlp-normal-plane": [PLANE_NORMAL],
  "hscmlp-two-vectors": [PLANE_THREE],
  "hscmlp-normal-form": [FOOT_INTERCEPTS],
  "hscmlp-intersection-plane": [PLANE_THREE],
  "hscmlp-plane-angle": [PLANE_ANGLES],
  "hscmlp-line-plane": [PLANE_ANGLES, LINE_IN_PLANE],
  "hscmlp-coplanar-test": [INTERSECTING],
  "hscmlp-coplanar-plane": [PLANE_THREE, INTERSECTING],
  "hscmlp-origin-distance": [POINT_PLANE],
  "hscmlp-point-distance": [POINT_PLANE],
};

/** skill <- needs: Vectors -> Line and Planes, links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: POINT_LINE, needs: AREAS_NORMALS }, // d = |AP × b| / |b|
  { skill: SHORTEST, needs: SCALAR_TRIPLE }, // d = |[(a₂ − a₁) b₁ b₂]| / |b₁ × b₂|
  { skill: INTERSECTING, needs: VOLUME_COPLANARITY },
  { skill: PLANE_ANGLES, needs: DOT },
];

export const LINE_AND_PLANES: ChapterMap = {
  bankChapter: "Line and Planes",
  notes: "line-and-planes",
  skills: SKILLS,
  cross: CROSS,
};
