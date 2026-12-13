/**
 * HSC Physics Thermodynamics: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { IDEAL_GAS_EQUATION, INTEGRATION, TEMPERATURE, WORK_ENERGY } from "./basics";

const td = learnChapter("thermodynamics");
const SYSTEMS = td("C01", "Systems and thermal equilibrium");
const INTERNAL_ENERGY = td("C02", "Internal energy, heat and work");
const GAS_WORK = td("C03", "Work done by a gas");
const FIRST_LAW = td("C04", "First law of thermodynamics");
const ISOBARIC = td("C05", "Isobaric and isochoric processes");
const ISOTHERMAL = td("C06", "Isothermal process");
const ADIABATIC = td("C07", "Adiabatic process");
const CYCLIC = td("C08", "Cyclic process");
const DIAGRAMS = td("C09", "p-V, V-T and p-T diagrams");
const ENGINES = td("C10", "Heat engines and the second law");
const CARNOT = td("C11", "Carnot engine");
const REFRIGERATORS = td("C12", "Refrigerators and heat pumps");
// The same class, another chapter: kinetic theory's internal energy and specific heats.
const KE_TEMPERATURE: SkillRef = { chapter: "kinetic-theory", code: "C05", title: "Kinetic energy and temperature" };
const SPECIFIC_HEATS: SkillRef = { chapter: "kinetic-theory", code: "C07", title: "Specific heats and Mayer's relation" };

const SKILLS: ChapterMap["skills"] = {
  "hscptd-system": [SYSTEMS],
  "hscptd-internal-energy": [INTERNAL_ENERGY],
  "hscptd-work": [GAS_WORK],
  "hscptd-first-law": [FIRST_LAW],
  "hscptd-first-law-calc": [FIRST_LAW],
  "hscptd-first-law-cases": [FIRST_LAW, ISOBARIC],
  "hscptd-equilibrium": [SYSTEMS],
  "hscptd-zeroth-law": [SYSTEMS],
  "hscptd-pv-diagram": [DIAGRAMS],
  "hscptd-isothermal": [ISOTHERMAL],
  "hscptd-adiabatic": [ADIABATIC],
  "hscptd-isobaric-isochoric": [ISOBARIC],
  "hscptd-cyclic": [CYCLIC],
  "hscptd-heat-engine": [ENGINES],
  "hscptd-cop": [REFRIGERATORS],
  "hscptd-refrigeration-cycle": [REFRIGERATORS],
  "hscptd-second-law": [ENGINES],
  "hscptd-carnot-cycle": [CARNOT],
  "hscptd-carnot-efficiency": [CARNOT],
};

/** skill <- needs: Class 11 heat and mechanics, and kinetic theory -> thermodynamics. */
const CROSS: CrossLink[] = [
  { skill: SYSTEMS, needs: TEMPERATURE },
  { skill: INTERNAL_ENERGY, needs: KE_TEMPERATURE },
  { skill: GAS_WORK, needs: WORK_ENERGY },
  { skill: GAS_WORK, needs: INTEGRATION }, // W = ∫ p dV
  { skill: ISOBARIC, needs: SPECIFIC_HEATS },
  { skill: ISOTHERMAL, needs: IDEAL_GAS_EQUATION },
  { skill: ADIABATIC, needs: SPECIFIC_HEATS }, // γ = Cp / Cv
];

export const THERMODYNAMICS: ChapterMap = {
  bankChapter: "Thermodynamics",
  notes: "thermodynamics",
  skills: SKILLS,
  cross: CROSS,
};
