/**
 * HSC Mathematics Vectors: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 *
 * NDA Maths already links Magnitude, Section formula, Dot product, Cross product and the Scalar
 * triple product downwards; only new links are here. Line and Planes builds on these skills, so
 * the ones it links to are exported.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { DET_PROPERTIES } from "./basics";

const ve = learnChapter("vectors");
const MAGNITUDE = ve("C01", "Vectors in space and their magnitude");
const ADDING = ve("C02", "Adding vectors and the triangle law");
const COLLINEAR_COPLANAR = ve("C03", "Collinear and coplanar vectors");
const SECTION = ve("C04", "Section formula");
export const DOT = ve("C05", "Dot product and the angle between vectors");
const PROJECTION = ve("C06", "Projection of a vector");
const DIRECTION_COSINES = ve("C07", "Direction cosines and direction ratios");
export const CROSS_PRODUCT = ve("C08", "Cross product");
export const AREAS_NORMALS = ve("C09", "Areas and unit normals from the cross product");
export const SCALAR_TRIPLE = ve("C10", "Scalar triple product");
export const VOLUME_COPLANARITY = ve("C11", "Volume and coplanarity");
const VECTOR_TRIPLE = ve("C12", "Vector triple product");
const TRIPLE_IDENTITIES = ve("C13", "Identities with triple products");

const SKILLS: ChapterMap["skills"] = {
  "hscmve-algebra": [ADDING, MAGNITUDE],
  "hscmve-magnitude": [MAGNITUDE],
  "hscmve-collinear": [COLLINEAR_COPLANAR],
  "hscmve-coplanar": [COLLINEAR_COPLANAR],
  "hscmve-division": [SECTION],
  "hscmve-ratio": [SECTION, COLLINEAR_COPLANAR],
  "hscmve-centroid": [SECTION],
  "hscmve-geometry": [SECTION, ADDING],
  "hscmve-angle": [DOT],
  "hscmve-projection": [PROJECTION],
  "hscmve-dircos": [DIRECTION_COSINES],
  "hscmve-dotproofs": [DOT],
  "hscmve-cross": [CROSS_PRODUCT],
  "hscmve-normal": [AREAS_NORMALS, CROSS_PRODUCT],
  "hscmve-area": [AREAS_NORMALS],
  "hscmve-box": [SCALAR_TRIPLE],
  "hscmve-volume": [VOLUME_COPLANARITY],
  "hscmve-coplanarity": [VOLUME_COPLANARITY],
  "hscmve-vtp": [VECTOR_TRIPLE, TRIPLE_IDENTITIES],
};

/** skill <- needs: links NDA Maths has not made. */
const CROSS: CrossLink[] = [
  { skill: VOLUME_COPLANARITY, needs: DET_PROPERTIES }, // [a b c] = 0 and swapping rows changes the sign
];

export const VECTORS: ChapterMap = {
  bankChapter: "Vectors",
  notes: "vectors",
  skills: SKILLS,
  cross: CROSS,
};
