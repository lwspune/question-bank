/**
 * MHT-CET Physics Motion in a Plane: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. Vector algebra and calculus come from Mathematical Methods, banking
 * and the vertical circle from Rotational Dynamics.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { VECTOR_PRODUCT } from "./basics";
import { BANKING, VERTICAL } from "./rotational-dynamics";

const mm = learnChapter("mathematical-methods");
const ADDING_VECTORS = mm("C02", "Adding and subtracting vectors");
const RESOLVING = mm("C03", "Resolving vectors");
export const DOT_PRODUCT = mm("C04", "The scalar (dot) product");
const DIFFERENTIAL = mm("C06", "Differential calculus in physics");
const INTEGRAL = mm("C07", "Integral calculus in physics");

const mp = learnChapter("motion-in-a-plane");
export const STRAIGHT_LINE = mp("C01", "Motion in a straight line");
export const MOTION_GRAPHS = mp("C02", "Graphs of motion");
const RELATIVE = mp("C04", "Relative velocity");
const PROJECTILE = mp("C05", "Projectile motion");
export const CIRCULAR = mp("C06", "Uniform circular motion");

export const MOTION_IN_A_PLANE: ChapterMap = {
  bankChapter: "Motion in a Plane",
  notes: "motion-in-a-plane",
  skills: {
    "cetp-mp-vector-addition": [ADDING_VECTORS, RESOLVING],
    "cetp-mp-vector-products": [DOT_PRODUCT, VECTOR_PRODUCT],
    "cetp-mp-equations-of-motion": [STRAIGHT_LINE],
    "cetp-mp-graphs-calculus": [MOTION_GRAPHS, DIFFERENTIAL, INTEGRAL],
    "cetp-mp-relative-motion": [RELATIVE],
    "cetp-mp-projectile": [PROJECTILE],
    "cetp-mp-circular-motion": [CIRCULAR, BANKING, VERTICAL],
  },
  cross: [],
};
