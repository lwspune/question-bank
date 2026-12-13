/**
 * MHT-CET Physics Laws of Motion: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. Braking problems are equations of motion, so they come from Motion in
 * a Plane; the flat curve from Rotational Dynamics.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { CENTRE_OF_MASS } from "./basics";
import { CIRCULAR, DOT_PRODUCT, MOTION_GRAPHS, STRAIGHT_LINE } from "./motion-in-a-plane";
import { FLAT_ROAD } from "./rotational-dynamics";

const lom = learnChapter("laws-of-motion");
const NEWTON = lom("C01", "Newton's laws of motion");
const FORCES = lom("C02", "Kinds of force");
export const WORK_ENERGY = lom("C03", "Work and the work-energy theorem");
const MOMENTUM = lom("C04", "Momentum, impulse and its conservation");
export const COLLISIONS = lom("C05", "Collisions");
const EQUILIBRIUM = lom("C07", "Torque, couples and equilibrium");
export const MECHANICAL_ENERGY = lom("C08", "Potential energy and conservation of mechanical energy");
const PULLEYS = lom("C09", "Levers and pulleys");

export const LAWS_OF_MOTION: ChapterMap = {
  bankChapter: "Laws of Motion",
  notes: "laws-of-motion",
  skills: {
    "cetp-lm-newton-applications": [NEWTON, FORCES, PULLEYS],
    "cetp-lm-force-work-power": [WORK_ENERGY, DOT_PRODUCT, FLAT_ROAD],
    "cetp-lm-retardation": [STRAIGHT_LINE, MOTION_GRAPHS],
    "cetp-lm-impulse": [MOMENTUM],
    "cetp-lm-collisions": [COLLISIONS],
    "cetp-lm-equilibrium": [EQUILIBRIUM, CENTRE_OF_MASS],
  },
  cross: [],
};
