/**
 * MHT-CET Physics Thermal Properties of Matter: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. Black-body radiation, Stefan's law and Wien's law are
 * taught in the HSC Kinetic Theory and Radiation chapter, so those skills come from there.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ABSOLUTE_TEMPERATURE } from "./basics";
import { WORK_ENERGY } from "./laws-of-motion";

const tp = learnChapter("thermal-properties");
const SCALES = tp("C01", "Temperature, heat and temperature scales");
const LINEAR = tp("C03", "Linear expansion");
const AREA_VOLUME = tp("C04", "Area and volume expansion");
export const CALORIMETRY = tp("C05", "Specific heat capacity and calorimetry");
const LATENT_HEAT = tp("C06", "Change of state and latent heat");
const CONDUCTION = tp("C07", "Conduction, convection and radiation");
const COOLING = tp("C08", "Newton's law of cooling");

const kt = learnChapter("kinetic-theory");
const ABSORPTION = kt("C08", "Absorption, reflection and transmission");
const KIRCHHOFF = kt("C09", "Emissive power and Kirchhoff's law");
const WIEN = kt("C10", "Blackbody spectrum and Wien's law");
const STEFAN = kt("C11", "Stefan–Boltzmann law");

export const THERMAL_PROPERTIES: ChapterMap = {
  bankChapter: "Thermal Properties of Matter",
  notes: "thermal-properties-of-matter",
  skills: {
    "cetp-th-temperature-scales": [SCALES],
    "cetp-th-linear-expansion": [LINEAR],
    "cetp-th-area-volume-expansion": [AREA_VOLUME],
    "cetp-th-calorimetry": [CALORIMETRY, LATENT_HEAT, WORK_ENERGY],
    "cetp-th-conduction": [CONDUCTION],
    "cetp-th-absorption-black-body": [ABSORPTION, KIRCHHOFF],
    "cetp-th-stefan-law": [STEFAN, ABSOLUTE_TEMPERATURE],
    "cetp-th-wien-law": [WIEN, STEFAN],
    "cetp-th-newton-cooling": [COOLING],
  },
  cross: [],
};
