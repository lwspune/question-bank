/**
 * MHT-CET Physics Thermodynamics: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const td = learnChapter("thermodynamics");
const WORK = td("C03", "Work done by a gas");
const FIRST_LAW = td("C04", "First law of thermodynamics");
const ISOBARIC = td("C05", "Isobaric and isochoric processes");
export const ADIABATIC = td("C07", "Adiabatic process");
const CYCLIC = td("C08", "Cyclic process");
const DIAGRAMS = td("C09", "p-V, V-T and p-T diagrams");
const CARNOT = td("C11", "Carnot engine");
const REFRIGERATORS = td("C12", "Refrigerators and heat pumps");

export const THERMODYNAMICS: ChapterMap = {
  bankChapter: "Thermodynamics",
  notes: "thermodynamics",
  skills: {
    "cetp-td-first-law-basics": [FIRST_LAW],
    "cetp-td-isobaric-heat-split": [ISOBARIC],
    "cetp-td-adiabatic-work": [ADIABATIC, WORK],
    "cetp-td-process-identification": [DIAGRAMS],
    "cetp-td-adiabatic-relations": [ADIABATIC],
    "cetp-td-combined-processes": [DIAGRAMS, CYCLIC],
    "cetp-td-carnot-efficiency": [CARNOT, REFRIGERATORS],
  },
  cross: [],
};
