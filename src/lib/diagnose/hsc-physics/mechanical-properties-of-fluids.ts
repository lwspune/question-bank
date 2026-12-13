/**
 * HSC Physics Mechanical Properties of Fluids: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ENERGY_CONSERVATION, NEWTONS_LAWS, SHEAR_MODULUS, WORK_ENERGY } from "./basics";

const fl = learnChapter("fluids");
const PRESSURE = fl("C01", "Pressure in a fluid");
const PASCAL = fl("C02", "Pascal's law and the hydraulic lift");
const SURFACE_TENSION = fl("C03", "Surface tension");
const SURFACE_ENERGY = fl("C04", "Surface energy");
const DROPS = fl("C05", "Drops merging and splitting");
const EXCESS_PRESSURE = fl("C06", "Excess pressure in drops and bubbles");
const CAPILLARITY = fl("C07", "Angle of contact and capillarity");
const VISCOSITY = fl("C08", "Viscosity and Reynolds number");
const STOKES = fl("C09", "Stokes' law and terminal velocity");
const CONTINUITY = fl("C10", "Equation of continuity");
const BERNOULLI = fl("C11", "Bernoulli's equation");
const BUOYANCY = fl("C12", "Buoyancy and flotation");

const SKILLS: ChapterMap["skills"] = {
  "hscpmf-pressure-depth": [PRESSURE],
  "hscpmf-pascal": [PASCAL],
  "hscpmf-molecular": [SURFACE_TENSION],
  "hscpmf-surface-energy": [SURFACE_ENERGY],
  "hscpmf-drops": [DROPS],
  "hscpmf-contact-angle": [CAPILLARITY],
  "hscpmf-laplace": [EXCESS_PRESSURE],
  "hscpmf-excess-pressure": [EXCESS_PRESSURE],
  "hscpmf-capillary-rise": [CAPILLARITY],
  "hscpmf-capillary-calc": [CAPILLARITY],
  "hscpmf-capillarity-uses": [CAPILLARITY],
  "hscpmf-viscosity-law": [VISCOSITY],
  "hscpmf-reynolds": [VISCOSITY],
  "hscpmf-stokes-law": [STOKES],
  "hscpmf-terminal-velocity": [STOKES, BUOYANCY],
  "hscpmf-continuity": [CONTINUITY],
  "hscpmf-bernoulli": [BERNOULLI],
  "hscpmf-torricelli": [BERNOULLI],
};

/** skill <- needs: Class 11 mechanics -> fluids. */
const CROSS: CrossLink[] = [
  { skill: SURFACE_ENERGY, needs: WORK_ENERGY }, // surface energy = work done to stretch the surface
  { skill: VISCOSITY, needs: SHEAR_MODULUS }, // tangential stress against a gradient
  { skill: STOKES, needs: NEWTONS_LAWS }, // terminal velocity: net force zero
  { skill: BERNOULLI, needs: ENERGY_CONSERVATION },
];

export const MECHANICAL_PROPERTIES_OF_FLUIDS: ChapterMap = {
  bankChapter: "Mechanical Properties of Fluids",
  notes: "mechanical-properties-of-fluids",
  skills: SKILLS,
  cross: CROSS,
};
