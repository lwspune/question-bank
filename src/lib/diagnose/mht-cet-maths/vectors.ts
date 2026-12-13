/**
 * MHT-CET Maths Vectors: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { TRIANGLE_CENTRES } from "./straight-line";
import { GREATEST_LEAST } from "./trigonometry-ii";

const v = learnChapter("vectors");
export const MAGNITUDE = v("C01", "Vectors in space and their magnitude");
const ADDING = v("C02", "Adding vectors and the triangle law");
const COLLINEAR_COPLANAR = v("C03", "Collinear and coplanar vectors");
export const SECTION = v("C04", "Section formula");
export const DOT = v("C05", "Dot product and the angle between vectors");
export const PROJECTION = v("C06", "Projection of a vector");
export const DIRECTION_COSINES = v("C07", "Direction cosines and direction ratios");
export const CROSS = v("C08", "Cross product");
export const AREAS = v("C09", "Areas and unit normals from the cross product");
export const STP = v("C10", "Scalar triple product");
export const VOLUME = v("C11", "Volume and coplanarity");
const VTP = v("C12", "Vector triple product");
const IDENTITIES = v("C13", "Identities with triple products");
const DETERMINANT_VALUE = learnChapter("determinants-and-matrices")("C01", "Value of a determinant");

export const VECTORS: ChapterMap = {
  bankChapter: "Vectors",
  notes: "vectors",
  skills: {
    "cetvec-mag-component-form": [MAGNITUDE],
    "cetvec-mag-magnitude-distance": [MAGNITUDE],
    "cetvec-mag-unit-vector": [MAGNITUDE],
    "cetvec-mag-magnitude-of-sum": [DOT, ADDING],
    "cetvec-mag-projection-perpendicular-sum": [PROJECTION, DOT],
    "cetvec-mag-diagonal-unit-vector": [ADDING, MAGNITUDE],
    "cetvec-geo-section-formula": [SECTION],
    "cetvec-geo-centroid-median": [SECTION],
    "cetvec-geo-ratio-collinearity": [SECTION, COLLINEAR_COPLANAR],
    "cetvec-geo-triangle-centres": [SECTION, MAGNITUDE],
    "cetvec-geo-triangle-parallelogram": [ADDING, DOT],
    "cetvec-lc-linear-combination": [ADDING],
    "cetvec-lc-collinear-condition": [COLLINEAR_COPLANAR],
    "cetvec-lc-coplanar-condition": [COLLINEAR_COPLANAR],
    "cetvec-lc-forming-combinations": [ADDING, MAGNITUDE],
    "cetvec-lc-three-point-collinearity": [COLLINEAR_COPLANAR, ADDING],
    "cetvec-lc-express-as-combination": [ADDING],
    "cetvec-lc-linear-dependence": [COLLINEAR_COPLANAR, DETERMINANT_VALUE],
    "cetvec-lc-collinear-pair-system": [COLLINEAR_COPLANAR],
    "cetvec-lc-vector-in-plane": [COLLINEAR_COPLANAR],
    "cetvec-lc-components-non-coplanar-basis": [ADDING, COLLINEAR_COPLANAR],
    "cetvec-dot-definition-two-forms": [DOT],
    "cetvec-dot-magnitude-of-combination": [DOT, MAGNITUDE],
    "cetvec-dot-perpendicularity-parameter": [DOT],
    "cetvec-dot-perpendicularity-disguises": [DOT, ADDING],
    "cetvec-dot-angle-formula": [DOT],
    "cetvec-dot-unit-vector-constraint-angle": [DOT],
    "cetvec-dot-projection": [PROJECTION],
    "cetvec-dot-projection-on-normal": [PROJECTION, CROSS],
    "cetvec-dot-mutually-orthogonal-system": [DOT],
    "cetvec-dot-unit-vector-of-combination": [DOT, MAGNITUDE],
    "cetvec-dot-identities-and-bounds": [DOT],
    "cetvec-dot-with-cross-constraints": [DOT, CROSS],
    "cetvec-dot-obtuse-for-all-x": [DOT],
    "cetvec-dot-moving-point-farthest": [DOT, GREATEST_LEAST],
    "cetvec-dot-orthocentre-perpendicular-interpretation": [DOT, TRIANGLE_CENTRES],
    "cetvec-cross-foundations-determinant": [CROSS, DETERMINANT_VALUE],
    "cetvec-cross-magnitude-and-angle": [CROSS],
    "cetvec-cross-area-of-triangle": [AREAS],
    "cetvec-cross-area-of-parallelogram": [AREAS],
    "cetvec-cross-scaling-identities": [CROSS, AREAS],
    "cetvec-cross-unit-perpendicular": [AREAS],
    "cetvec-cross-solving-vector-equations": [CROSS, DOT],
    "cetvec-cross-finding-unknown-components": [CROSS],
    "cetvec-cross-parallel-collinear": [CROSS, COLLINEAR_COPLANAR],
    "cetvec-cross-vector-triple-product": [VTP],
    "cetvec-cross-triple-magnitude": [VTP, CROSS],
    "cetvec-cross-angle-from-constraints": [CROSS, DOT],
    "cetvec-stp-foundation-determinant": [STP, DETERMINANT_VALUE],
    "cetvec-stp-foundation-cyclic-sign": [STP],
    "cetvec-stp-value-and-geometric": [STP],
    "cetvec-stp-coplanarity-three-vectors": [VOLUME],
    "cetvec-stp-linear-combinations": [STP, IDENTITIES],
    "cetvec-stp-volume-parallelepiped": [VOLUME],
    "cetvec-stp-volume-tetrahedron": [VOLUME],
    "cetvec-stp-reciprocal-basis": [IDENTITIES],
    "cetvec-vtp-bac-cab": [VTP],
    "cetvec-vtp-orthogonal-coplanar": [VTP, COLLINEAR_COPLANAR],
    "cetvec-stp-cross-scalar-equation": [CROSS, DOT],
  },
  cross: [],
};
