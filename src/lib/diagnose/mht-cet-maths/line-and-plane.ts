/**
 * MHT-CET Maths Line and Plane: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. Direction cosines and the vector products come from Vectors.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { AREAS, CROSS, DIRECTION_COSINES, DOT, MAGNITUDE, PROJECTION, SECTION, STP, VOLUME } from "./vectors";

const lp = learnChapter("line-and-plane");
const LINE_EQ = lp("C01", "Vector and Cartesian equations of a line");
const ANGLE_LINES = lp("C02", "Angle between two lines");
const POINT_LINE = lp("C03", "Distance of a point from a line");
const SHORTEST = lp("C04", "Shortest distance between two lines");
const COPLANAR_LINES = lp("C05", "Intersecting and coplanar lines");
const PLANE_NORMAL = lp("C06", "Equation of a plane from a normal");
const PLANE_POINTS = lp("C07", "Plane through three points or containing lines");
const FOOT_INTERCEPTS = lp("C08", "Foot of the perpendicular and intercepts");
const POINT_PLANE = lp("C09", "Distance of a point from a plane");
const ANGLE_PLANES = lp("C10", "Angle between planes, and a line and a plane");
const LINE_IN_PLANE = lp("C11", "A line meeting or lying in a plane");

export const LINE_AND_PLANE: ChapterMap = {
  bankChapter: "Line and Plane",
  notes: "line-and-plane",
  skills: {
    "cetlp-line-dr-dc-identity": [DIRECTION_COSINES],
    "cetlp-line-symmetric-vector-form": [LINE_EQ],
    "cetlp-line-through-two-points": [LINE_EQ],
    "cetlp-line-cartesian-normalize": [LINE_EQ, DIRECTION_COSINES],
    "cetlp-line-direction-cross-product": [CROSS, LINE_EQ],
    "cetlp-line-unit-vector": [AREAS, LINE_EQ],
    "cetlp-line-axis-angle": [DIRECTION_COSINES],
    "cetlp-line-dc-constraint-system": [DIRECTION_COSINES],
    "cetlp-plane-forms-overview": [PLANE_NORMAL],
    "cetlp-normal-direction-cosines": [PLANE_NORMAL, DIRECTION_COSINES],
    "cetlp-plane-parallel-axis-and-plane": [PLANE_NORMAL],
    "cetlp-plane-normal-foot-perpendicular": [FOOT_INTERCEPTS, PLANE_NORMAL],
    "cetlp-plane-normal-from-angles": [PLANE_NORMAL, DIRECTION_COSINES],
    "cetlp-plane-perp-two-planes": [PLANE_NORMAL, CROSS],
    "cetlp-plane-parallel-two-lines": [PLANE_POINTS, CROSS],
    "cetlp-plane-through-three-points": [PLANE_POINTS],
    "cetlp-plane-perp-bisector-segment": [PLANE_NORMAL, SECTION],
    "cetlp-plane-family-intersection": [PLANE_POINTS, PLANE_NORMAL],
    "cetlp-plane-intercept-triangle": [FOOT_INTERCEPTS, AREAS],
    "cetlp-plane-mirror-image": [PLANE_NORMAL, SECTION],
    "cetlp-dr-dc-foundations": [DIRECTION_COSINES, DOT, CROSS],
    "cetlp-angle-between-lines": [ANGLE_LINES],
    "cetlp-angle-between-planes": [ANGLE_PLANES],
    "cetlp-angle-line-plane": [ANGLE_PLANES],
    "cetlp-parallel-perp-conditions": [ANGLE_LINES, ANGLE_PLANES],
    "cetlp-line-in-plane": [LINE_IN_PLANE],
    "cetlp-direction-angle-systems": [DIRECTION_COSINES, ANGLE_LINES],
    "cetlp-line-of-intersection-axis": [CROSS, DIRECTION_COSINES],
    "cetlp-distance-axes-origin": [MAGNITUDE],
    "cetlp-distance-point-plane": [POINT_PLANE],
    "cetlp-equidistant-parallel-planes": [POINT_PLANE],
    "cetlp-distance-point-line-crossprod": [POINT_LINE],
    "cetlp-distance-parallel-lines": [POINT_LINE, SHORTEST],
    "cetlp-dist-shortest-skew": [SHORTEST],
    "cetlp-plane-from-conditions-distance": [PLANE_POINTS, POINT_PLANE],
    "cetlp-line-meets-plane": [LINE_IN_PLANE],
    "cetlp-foot-perpendicular-line": [POINT_LINE, LINE_EQ],
    "cetlp-foot-perpendicular-plane": [FOOT_INTERCEPTS],
    "cetlp-mirror-image-plane": [FOOT_INTERCEPTS, SECTION],
    "cetlp-mirror-image-line": [POINT_LINE, SECTION],
    "cetlp-image-of-line-in-plane": [FOOT_INTERCEPTS, LINE_EQ],
    "cetlp-projection-onto-line": [PROJECTION, DIRECTION_COSINES],
    "cetlp-projection-onto-plane": [PROJECTION, ANGLE_PLANES],
    "cetlp-line-parametric-point": [LINE_EQ],
    "cetlp-line-meets-plane-pt": [LINE_IN_PLANE],
    "cetlp-two-lines-intersection-point": [COPLANAR_LINES],
    "cetlp-coplanarity-condition-k": [COPLANAR_LINES, STP],
    "cetlp-four-points-coplanar": [VOLUME],
    "cetlp-shortest-distance-skew": [SHORTEST],
    "cetlp-plane-intersection-direction": [CROSS, PLANE_NORMAL],
    "cetlp-transversal-two-lines": [COPLANAR_LINES, LINE_EQ],
    "cetlp-line-in-plane-condition": [LINE_IN_PLANE],
    "cetlp-tetrahedron-centroid": [SECTION],
    "cetlp-tetrahedron-volume-triple-product": [VOLUME],
    "cetlp-tetrahedron-from-plane-intercepts": [FOOT_INTERCEPTS, VOLUME],
  },
  cross: [],
};
