/**
 * HSC Physics Semiconductor Devices: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { EXTRINSIC, OHMS_LAW, PN_DIODE } from "./basics";

const sd = learnChapter("semiconductor-devices");
const PN_JUNCTION = sd("C01", "Doping and the p-n junction");
const RECTIFIERS = sd("C02", "Half-wave and full-wave rectifiers");
const RIPPLE = sd("C03", "Ripple and filter circuits");
const ZENER = sd("C04", "The Zener diode");
const OPTO = sd("C05", "Photodiode, solar cell and LED");
const BJT = sd("C06", "The bipolar junction transistor");
const GAINS = sd("C07", "Current gains alpha and beta");
const AMPLIFIER = sd("C08", "The transistor as an amplifier");
const BASIC_GATES = sd("C09", "Logic gates: OR, AND and NOT");
const DERIVED_GATES = sd("C10", "NAND, NOR and XOR gates");
// The same class, other chapters.
const AVERAGE_RMS: SkillRef = { chapter: "ac-circuits", code: "C01", title: "Average and rms values" };
const CAPACITANCE: SkillRef = { chapter: "electrostatics-12", code: "C11", title: "Capacitance and the parallel plate capacitor" };
const PHOTON_ENERGY: SkillRef = { chapter: "dual-nature", code: "C01", title: "Photons and their energy" };
const JUNCTION_LAW: SkillRef = { chapter: "current-electricity", code: "C01", title: "Kirchhoff's current law" };

const SKILLS: ChapterMap["skills"] = {
  "hscpsd-semiconductors": [PN_JUNCTION, EXTRINSIC],
  "hscpsd-half-wave": [RECTIFIERS],
  "hscpsd-full-wave": [RECTIFIERS],
  "hscpsd-ripple-filter": [RIPPLE],
  "hscpsd-zener-diode": [ZENER],
  "hscpsd-zener-regulator": [ZENER],
  "hscpsd-zener-design": [ZENER, OHMS_LAW],
  "hscpsd-photodiode": [OPTO],
  "hscpsd-solar-cell": [OPTO],
  "hscpsd-led": [OPTO],
  "hscpsd-led-advantages": [OPTO],
  "hscpsd-bjt-structure": [BJT],
  "hscpsd-bjt-working": [BJT],
  "hscpsd-alpha-beta": [GAINS],
  "hscpsd-bjt-regions": [BJT],
  "hscpsd-ce-amplifier": [AMPLIFIER],
  "hscpsd-logic-gate": [BASIC_GATES],
  "hscpsd-basic-gates": [BASIC_GATES],
  "hscpsd-derived-gates": [DERIVED_GATES],
};

/** skill <- needs: Class 11 semiconductors, and Class 12 AC, capacitors, photons, circuits -> devices. */
const CROSS: CrossLink[] = [
  { skill: PN_JUNCTION, needs: EXTRINSIC },
  { skill: PN_JUNCTION, needs: PN_DIODE },
  { skill: RECTIFIERS, needs: AVERAGE_RMS },
  { skill: RIPPLE, needs: CAPACITANCE }, // the capacitor filter
  { skill: OPTO, needs: PHOTON_ENERGY },
  { skill: GAINS, needs: JUNCTION_LAW }, // I_E = I_B + I_C
];

export const SEMICONDUCTOR_DEVICES: ChapterMap = {
  bankChapter: "Semiconductor Devices",
  notes: "semiconductor-devices",
  skills: SKILLS,
  cross: CROSS,
};
