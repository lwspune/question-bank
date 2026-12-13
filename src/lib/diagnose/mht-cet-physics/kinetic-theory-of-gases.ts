/**
 * MHT-CET Physics Kinetic Theory of Gases: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ABSOLUTE_TEMPERATURE } from "./basics";
import { ADIABATIC } from "./thermodynamics";

const kt = learnChapter("kinetic-theory");
const IDEAL_REAL = kt("C01", "Ideal and real gases");
const PRESSURE = kt("C03", "Pressure of an ideal gas");
const RMS = kt("C04", "Root mean square speed");
const KE_TEMPERATURE = kt("C05", "Kinetic energy and temperature");
const DEGREES_OF_FREEDOM = kt("C06", "Degrees of freedom and equipartition");
const SPECIFIC_HEATS = kt("C07", "Specific heats and Mayer's relation");

export const KINETIC_THEORY_OF_GASES: ChapterMap = {
  bankChapter: "Kinetic Theory of Gases",
  notes: "kinetic-theory-of-gases",
  skills: {
    "cetp-kt-gas-laws": [ABSOLUTE_TEMPERATURE],
    "cetp-kt-ideal-gas-equation": [IDEAL_REAL, ABSOLUTE_TEMPERATURE],
    "cetp-kt-pressure": [PRESSURE],
    "cetp-kt-rms-speed": [RMS],
    "cetp-kt-rms-adiabatic": [RMS, ADIABATIC],
    "cetp-kt-average-ke": [KE_TEMPERATURE],
    "cetp-kt-specific-heats": [DEGREES_OF_FREEDOM, SPECIFIC_HEATS],
  },
  cross: [],
};
