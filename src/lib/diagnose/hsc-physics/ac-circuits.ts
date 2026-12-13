/**
 * HSC Physics AC Circuits: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { ADDING_VECTORS, ELECTRICAL_POWER, INTEGRATION, OHMS_LAW } from "./basics";

const ac = learnChapter("ac-circuits");
const AVERAGE_RMS = ac("C01", "Average and rms values");
const PHASORS = ac("C02", "Phasors");
const RESISTOR = ac("C03", "A resistor on AC");
const INDUCTOR = ac("C04", "An inductor on AC");
const CAPACITOR = ac("C05", "A capacitor on AC");
const SERIES_LCR = ac("C06", "The series LCR circuit");
const SERIES_RESONANCE = ac("C07", "Series resonance and the Q factor");
const PARALLEL_RESONANCE = ac("C08", "Parallel resonance");
const POWER = ac("C09", "Power in an AC circuit");
const LC = ac("C10", "LC oscillations");
// The same class, other chapters.
const GENERATORS: SkillRef = { chapter: "electromagnetic-induction", code: "C06", title: "Generators and back emf" };
const SELF_INDUCTANCE: SkillRef = { chapter: "electromagnetic-induction", code: "C08", title: "Self-inductance" };
const INDUCTOR_ENERGY: SkillRef = { chapter: "electromagnetic-induction", code: "C10", title: "Energy stored in an inductor" };
const CAPACITANCE: SkillRef = { chapter: "electrostatics-12", code: "C11", title: "Capacitance and the parallel plate capacitor" };
const CAPACITOR_ENERGY: SkillRef = { chapter: "electrostatics-12", code: "C14", title: "Energy stored in a capacitor" };

const SKILLS: ChapterMap["skills"] = {
  "hscpac-sinusoid": [AVERAGE_RMS],
  "hscpac-average-value": [AVERAGE_RMS],
  "hscpac-rms-value": [AVERAGE_RMS],
  "hscpac-resistor": [RESISTOR, PHASORS],
  "hscpac-l-and-c": [INDUCTOR, CAPACITOR],
  "hscpac-terms": [INDUCTOR, CAPACITOR, SERIES_LCR],
  "hscpac-series-lcr": [SERIES_LCR],
  "hscpac-average-power": [POWER],
  "hscpac-power-factor": [POWER],
  "hscpac-wattless": [POWER],
  "hscpac-lc-energy": [LC],
  "hscpac-lc-frequency": [LC],
  "hscpac-series-resonance": [SERIES_RESONANCE],
  "hscpac-parallel-resonance": [PARALLEL_RESONANCE, SERIES_RESONANCE],
};

/** skill <- needs: Class 11 current and vectors, and Class 12 induction and capacitors -> AC. */
const CROSS: CrossLink[] = [
  { skill: AVERAGE_RMS, needs: GENERATORS },
  { skill: AVERAGE_RMS, needs: INTEGRATION },
  { skill: PHASORS, needs: ADDING_VECTORS },
  { skill: RESISTOR, needs: OHMS_LAW },
  { skill: INDUCTOR, needs: SELF_INDUCTANCE },
  { skill: CAPACITOR, needs: CAPACITANCE },
  { skill: POWER, needs: ELECTRICAL_POWER },
  { skill: LC, needs: INDUCTOR_ENERGY },
  { skill: LC, needs: CAPACITOR_ENERGY },
];

export const AC_CIRCUITS: ChapterMap = {
  bankChapter: "AC Circuits",
  notes: "ac-circuits",
  skills: SKILLS,
  cross: CROSS,
};
