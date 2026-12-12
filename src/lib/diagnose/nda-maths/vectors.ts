/**
 * NDA Maths Vectors (2026-12-12): Learn's "vectors" chapter. Magnitude sits on the 3D distance
 * formula, the section formula on Class 10's, the dot product on the standard trig values, and
 * the cross and triple products on the value of a determinant. Shape: pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const vc = learnChapter("vectors");

const MAGNITUDE = vc("C01", "Vectors in space and their magnitude");
const ADDING = vc("C02", "Adding vectors and the triangle law");
const COLLINEAR = vc("C03", "Collinear and coplanar vectors");
const SECTION = vc("C04", "Section formula");
const DOT = vc("C05", "Dot product and the angle between vectors");
const PROJECTION = vc("C06", "Projection of a vector");
const DIRECTION_COSINES = vc("C07", "Direction cosines and direction ratios");
const CROSS_PRODUCT = vc("C08", "Cross product");
const AREAS_NORMALS = vc("C09", "Areas and unit normals from the cross product");
const TRIPLE = vc("C10", "Scalar triple product");
const VOLUME = vc("C11", "Volume and coplanarity");
const VECTOR_TRIPLE = vc("C12", "Vector triple product");
const IDENTITIES = vc("C13", "Identities with triple products");

const DISTANCE_3D = learnChapter("introduction-to-3d-geometry")("C02", "Distance between two points");
const SECTION_10 = learnChapter("coordinate-geometry-10")("C05", "Section formula");
const STANDARD_VALUES = learnChapter("trigonometric-functions")("C03", "Values at standard angles");
const DETERMINANT = learnChapter("determinants-and-matrices")("C01", "Value of a determinant");

const SKILLS: Record<string, SkillRef[]> = {
  // Magnitude, projection, direction cosines
  "magnitude-and-distance": [MAGNITUDE, DISTANCE_3D],
  "direction-cosines": [DIRECTION_COSINES],
  "scalar-projection": [PROJECTION],
  "unit-vector-and-direction-construction": [MAGNITUDE],
  // Dot product
  "dot-product-evaluation-and-work": [DOT],
  "perpendicularity-test": [DOT],
  "angle-via-dot-product-formula": [DOT],
  "solve-perpendicularity-constraint-system": [DOT],
  "unit-vector-orthogonal-triple-configurations": [DOT, MAGNITUDE],
  // Cross and triple products
  "cross-product-algebra-and-properties": [CROSS_PRODUCT],
  "cross-product-magnitude-area-and-lagrange": [AREAS_NORMALS],
  "unit-vector-perpendicular-via-cross": [AREAS_NORMALS],
  "moment-of-force": [CROSS_PRODUCT],
  "scalar-triple-product-and-coplanarity": [TRIPLE, VOLUME],
  "triple-product-cyclic-and-derived-identities": [IDENTITIES],
  "vector-triple-product-bac-cab": [VECTOR_TRIPLE],
  // Vector geometry
  "triangle-vector-loop-and-centroid": [ADDING, SECTION],
  "parallelogram-properties-and-diagonals": [ADDING, DOT],
  "angles-and-vertices-from-position-vectors": [DOT, SECTION],
  "distance-identities-in-quadrilaterals": [DOT],
  // Foundations
  "what-is-a-vector": [MAGNITUDE],
  "position-and-displacement-vectors": [ADDING],
  "vector-addition": [ADDING],
  "scalar-multiplication": [ADDING],
  "component-form-and-basis": [MAGNITUDE],
  "types-of-vectors": [COLLINEAR],
  "collinearity-and-vector-relations-in-figures": [COLLINEAR],
  "section-formula-internal-external": [SECTION],
};

/** skill <- needs. */
const CROSS: CrossLink[] = [
  { skill: MAGNITUDE, needs: DISTANCE_3D },
  { skill: SECTION, needs: SECTION_10 },
  { skill: DOT, needs: STANDARD_VALUES },
  { skill: CROSS_PRODUCT, needs: DETERMINANT },
  { skill: TRIPLE, needs: DETERMINANT },
];

export const VECTORS: ChapterMap = {
  bankChapter: "Vectors",
  notes: "vectors",
  skills: SKILLS,
  cross: CROSS,
};
