/**
 * HSC Physics Kinetic Theory of Gases and Radiation: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { COOLING_11, HEAT_TRANSFER, IDEAL_GAS_EQUATION, MOMENTUM, SPECIFIC_HEAT } from "./basics";

const kt = learnChapter("kinetic-theory");
const IDEAL_REAL = kt("C01", "Ideal and real gases");
const MEAN_FREE_PATH = kt("C02", "Mean free path");
const PRESSURE = kt("C03", "Pressure of an ideal gas");
const RMS = kt("C04", "Root mean square speed");
const KE_TEMPERATURE = kt("C05", "Kinetic energy and temperature");
const EQUIPARTITION = kt("C06", "Degrees of freedom and equipartition");
const SPECIFIC_HEATS = kt("C07", "Specific heats and Mayer's relation");
const ART = kt("C08", "Absorption, reflection and transmission");
const KIRCHHOFF = kt("C09", "Emissive power and Kirchhoff's law");
const WIEN = kt("C10", "Blackbody spectrum and Wien's law");
const STEFAN = kt("C11", "Stefan–Boltzmann law");
const COOLING = kt("C12", "Newton's law of cooling");

const SKILLS: ChapterMap["skills"] = {
  "hscpkt-gas-laws": [IDEAL_REAL, IDEAL_GAS_EQUATION],
  "hscpkt-ideal-real": [IDEAL_REAL],
  "hscpkt-assumptions": [PRESSURE],
  "hscpkt-mean-free-path": [MEAN_FREE_PATH],
  "hscpkt-pressure-derivation": [PRESSURE],
  "hscpkt-boyle-kinetic": [PRESSURE, IDEAL_REAL],
  "hscpkt-rms-speed": [RMS],
  "hscpkt-temperature": [KE_TEMPERATURE],
  "hscpkt-gas-energy": [KE_TEMPERATURE],
  "hscpkt-dof": [EQUIPARTITION],
  "hscpkt-equipartition-law": [EQUIPARTITION],
  "hscpkt-mayer-relation": [SPECIFIC_HEATS],
  "hscpkt-cp-cv-values": [SPECIFIC_HEATS],
  "hscpkt-solids-water": [SPECIFIC_HEATS, SPECIFIC_HEAT],
  "hscpkt-art-relation": [ART],
  "hscpkt-athermanous": [ART],
  "hscpkt-perfect-blackbody": [ART],
  "hscpkt-emissive-power": [KIRCHHOFF],
  "hscpkt-stefan": [STEFAN],
  "hscpkt-cooling": [COOLING],
  "hscpkt-kirchhoff-law": [KIRCHHOFF],
  "hscpkt-kirchhoff-uses": [KIRCHHOFF],
  "hscpkt-spectral-curve": [WIEN],
  "hscpkt-wien-law": [WIEN],
};

/** skill <- needs: Class 11 heat and mechanics -> kinetic theory and radiation. */
const CROSS: CrossLink[] = [
  { skill: IDEAL_REAL, needs: IDEAL_GAS_EQUATION },
  { skill: PRESSURE, needs: MOMENTUM }, // pressure from the change of momentum at the wall
  { skill: KE_TEMPERATURE, needs: IDEAL_GAS_EQUATION },
  { skill: SPECIFIC_HEATS, needs: SPECIFIC_HEAT },
  { skill: ART, needs: HEAT_TRANSFER },
  { skill: COOLING, needs: COOLING_11 },
];

export const KINETIC_THEORY: ChapterMap = {
  bankChapter: "Kinetic Theory of Gases and Radiation",
  notes: "kinetic-theory-of-gases",
  skills: SKILLS,
  cross: CROSS,
};
