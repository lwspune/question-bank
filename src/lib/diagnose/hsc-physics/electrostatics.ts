/**
 * HSC Physics Electrostatics: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { CHARGE, COULOMB, DIFFERENTIATION, DIPOLE_11, FIELD, FLUX_GAUSS, TORQUE_11, WORK_ENERGY } from "./basics";

const es = learnChapter("electrostatics-12");
const GAUSS = es("C01", "Gauss' law");
const SPHERE = es("C02", "Field of a charged sphere");
const LINE = es("C03", "Field of a line of charge");
const SHEET = es("C04", "Field of a plane sheet");
const POTENTIAL = es("C05", "Electric potential");
const GRADIENT = es("C06", "Potential gradient");
const DIPOLE_POTENTIAL = es("C07", "Potential of a dipole and equipotentials");
const SYSTEM_ENERGY = es("C08", "Potential energy of a system of charges");
const DIPOLE_FIELD = es("C09", "A dipole in a uniform field");
const CONDUCTORS = es("C10", "Conductors and dielectrics");
const CAPACITANCE = es("C11", "Capacitance and the parallel plate capacitor");
const SERIES_PARALLEL = es("C12", "Capacitors in series and parallel");
const DIELECTRIC = es("C13", "A capacitor with a dielectric");
const STORED_ENERGY = es("C14", "Energy stored in a capacitor");
// Taught in Class 11 here (Electromagnetic Waves and Communication System).
const DISPLACEMENT_CURRENT: SkillRef = { chapter: "em-waves-communication", code: "C06", title: "Displacement current" };

const SKILLS: ChapterMap["skills"] = {
  "hscpes-gauss-law": [GAUSS, FLUX_GAUSS],
  "hscpes-shell": [SPHERE],
  "hscpes-wire-sheet": [LINE, SHEET],
  "hscpes-potential-def": [POTENTIAL],
  "hscpes-point-charge": [POTENTIAL],
  "hscpes-dipole-potential": [DIPOLE_POTENTIAL],
  "hscpes-gradient": [GRADIENT],
  "hscpes-equipotential": [DIPOLE_POTENTIAL],
  "hscpes-system-energy": [SYSTEM_ENERGY],
  "hscpes-dipole-torque": [DIPOLE_FIELD],
  "hscpes-dipole-pe": [DIPOLE_FIELD],
  "hscpes-conductors": [CONDUCTORS],
  "hscpes-polar": [CONDUCTORS],
  "hscpes-van-de-graaff": [CONDUCTORS, SPHERE],
  "hscpes-capacitance": [CAPACITANCE],
  "hscpes-series-parallel": [SERIES_PARALLEL],
  "hscpes-parallel-plate": [CAPACITANCE],
  "hscpes-dielectric-slab": [DIELECTRIC],
  "hscpes-battery": [DIELECTRIC, STORED_ENERGY],
  "hscpes-displacement": [DISPLACEMENT_CURRENT, CAPACITANCE],
  "hscpes-stored-energy": [STORED_ENERGY],
  "hscpes-charge-sharing": [STORED_ENERGY],
  "hscpes-energy-density": [STORED_ENERGY],
};

/** skill <- needs: Class 11 electrostatics and mechanics -> Class 12 electrostatics. */
const CROSS: CrossLink[] = [
  { skill: GAUSS, needs: FLUX_GAUSS },
  { skill: POTENTIAL, needs: FIELD },
  { skill: POTENTIAL, needs: WORK_ENERGY }, // potential = work per unit charge
  { skill: GRADIENT, needs: DIFFERENTIATION }, // E = -dV/dx
  { skill: DIPOLE_POTENTIAL, needs: DIPOLE_11 },
  { skill: SYSTEM_ENERGY, needs: COULOMB },
  { skill: DIPOLE_FIELD, needs: DIPOLE_11 },
  { skill: DIPOLE_FIELD, needs: TORQUE_11 },
  { skill: CONDUCTORS, needs: CHARGE },
];

export const ELECTROSTATICS: ChapterMap = {
  bankChapter: "Electrostatics",
  notes: "electrostatics",
  skills: SKILLS,
  cross: CROSS,
};
