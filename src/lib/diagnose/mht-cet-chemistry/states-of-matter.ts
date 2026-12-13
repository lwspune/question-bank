/**
 * MHT-CET Chemistry States of Matter: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { IDEAL_GAS, KINETIC_THEORY, MOLAR_MASS, PARTIAL_PRESSURES } from "./basics";

const som = learnChapter("states-of-matter");
const GASES = som("C01", "Gases, pressure and temperature");
const GAS_LAWS = som("C03", "Boyle's and Charles' laws");

export const STATES_OF_MATTER: ChapterMap = {
  bankChapter: "States of Matter",
  notes: "states-of-matter",
  skills: {
    "cetsom-gas-boyle": [GAS_LAWS],
    "cetsom-gas-charles": [GAS_LAWS],
    "cetsom-gas-gay-lussac": [GASES, GAS_LAWS],
    "cetsom-gas-combined": [GAS_LAWS, IDEAL_GAS],
    "cetsom-gas-ideal-equation": [IDEAL_GAS],
    "cetsom-gas-pressure-molar-mass": [IDEAL_GAS, MOLAR_MASS],
    "cetsom-dalton-partial-pressure": [PARTIAL_PRESSURES],
    "cetsom-dalton-rms-velocity": [KINETIC_THEORY],
    "cetsom-dalton-ktg-postulates": [KINETIC_THEORY],
    "cetsom-dalton-real-gas-deviation": [KINETIC_THEORY],
  },
  cross: [],
};
