/**
 * The Class 11 basics HSC Physics maps link down to (Maharashtra Class 11 Physics, mh-sb-11-physics),
 * named once so every chapter map uses the same titles. Titles are the live Learn titles: the
 * seed and smoke scripts compare them with the DB (src/lib/diagnose/pilot.ts).
 */
import { learnChapter } from "../pilot";

const mm = learnChapter("mathematical-methods");
const mip = learnChapter("motion-in-a-plane");
const lom = learnChapter("laws-of-motion");
const grav = learnChapter("gravitation");
const solids = learnChapter("mechanical-properties-solids");
const thermal = learnChapter("thermal-properties");

export const VECTORS = mm("C01", "Scalars, vectors and multiplying by a scalar");
export const ADDING_VECTORS = mm("C02", "Adding and subtracting vectors");
export const RESOLVING = mm("C03", "Resolving vectors");
export const DOT_PRODUCT = mm("C04", "The scalar (dot) product");
export const CROSS_PRODUCT = mm("C05", "The vector (cross) product");
export const DIFFERENTIATION = mm("C06", "Differential calculus in physics");
export const INTEGRATION = mm("C07", "Integral calculus in physics");

export const STRAIGHT_LINE = mip("C01", "Motion in a straight line");
export const PLANE_MOTION = mip("C03", "Velocity and acceleration in a plane");
export const UCM = mip("C06", "Uniform circular motion");

export const NEWTONS_LAWS = lom("C01", "Newton's laws of motion");
export const KINDS_OF_FORCE = lom("C02", "Kinds of force");
export const WORK_ENERGY = lom("C03", "Work and the work-energy theorem");
export const MOMENTUM = lom("C04", "Momentum, impulse and its conservation");
export const CENTRE_OF_MASS = lom("C06", "Centre of mass");
export const TORQUE_11 = lom("C07", "Torque, couples and equilibrium");
export const ENERGY_CONSERVATION = lom("C08", "Potential energy and conservation of mechanical energy");

export const GRAVITY_G = grav("C03", "Acceleration due to gravity");

export const STRESS_STRAIN = solids("C01", "Stress, strain and Hooke's law");
export const SHEAR_MODULUS = solids("C04", "Bulk and shear moduli");

export const TEMPERATURE = thermal("C01", "Temperature, heat and temperature scales");
export const IDEAL_GAS_EQUATION = thermal("C02", "Absolute temperature and the ideal gas equation");
export const SPECIFIC_HEAT = thermal("C05", "Specific heat capacity and calorimetry");
export const HEAT_TRANSFER = thermal("C07", "Conduction, convection and radiation");
export const COOLING_11 = thermal("C08", "Newton's law of cooling");
