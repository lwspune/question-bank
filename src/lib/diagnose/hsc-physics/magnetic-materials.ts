/**
 * HSC Physics Magnetic Materials: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { BAR_MAGNET, TORQUE_11 } from "./basics";

const mat = learnChapter("magnetic-materials");
const MAGNET_IN_FIELD = mat("C01", "Torque and energy of a magnet in a field");
const OSCILLATING_MAGNET = mat("C02", "An oscillating magnet");
const ELECTRON_MAGNET = mat("C03", "The electron as a magnet");
const MAGNETIZATION = mat("C04", "Magnetization, intensity and susceptibility");
const THREE_CLASSES = mat("C05", "Diamagnetic, paramagnetic and ferromagnetic materials");
const CURIE = mat("C06", "Curie's law and the Curie temperature");
const HYSTERESIS = mat("C07", "Hysteresis");
const MAGNETS_SHIELDING = mat("C08", "Permanent magnets, electromagnets and shielding");
// The same class, other chapters.
const ANGULAR_SHM: SkillRef = { chapter: "oscillations", code: "C10", title: "Angular S.H.M. and a vibrating magnet" };
const LOOP_MOMENT: SkillRef = { chapter: "magnetic-fields-current", code: "C08", title: "Magnetic dipole moment of a loop" };
const SOLENOID: SkillRef = { chapter: "magnetic-fields-current", code: "C11", title: "Solenoid and toroid" };

const SKILLS: ChapterMap["skills"] = {
  "hscpmm-torque-energy": [MAGNET_IN_FIELD],
  "hscpmm-shm-derivation": [OSCILLATING_MAGNET],
  "hscpmm-oscillation-calc": [OSCILLATING_MAGNET],
  "hscpmm-orbital-moment": [ELECTRON_MAGNET],
  "hscpmm-gyromagnetic-bohr": [ELECTRON_MAGNET],
  "hscpmm-magnetization": [MAGNETIZATION],
  "hscpmm-intensity-susceptibility": [MAGNETIZATION],
  "hscpmm-permeability": [MAGNETIZATION],
  "hscpmm-three-classes": [THREE_CLASSES],
  "hscpmm-curie-law": [CURIE],
  "hscpmm-domains": [THREE_CLASSES],
  "hscpmm-curie-temperature": [CURIE],
  "hscpmm-hysteresis-loop": [HYSTERESIS],
  "hscpmm-soft-hard": [HYSTERESIS, MAGNETS_SHIELDING],
  "hscpmm-electromagnets": [MAGNETS_SHIELDING],
  "hscpmm-shielding": [MAGNETS_SHIELDING],
};

/** skill <- needs: Class 11 magnetism and mechanics, and Class 12 fields and S.H.M. -> materials. */
const CROSS: CrossLink[] = [
  { skill: MAGNET_IN_FIELD, needs: BAR_MAGNET },
  { skill: MAGNET_IN_FIELD, needs: TORQUE_11 },
  { skill: OSCILLATING_MAGNET, needs: ANGULAR_SHM },
  { skill: ELECTRON_MAGNET, needs: LOOP_MOMENT }, // a revolving electron is a current loop
  { skill: MAGNETIZATION, needs: SOLENOID }, // H = nI
];

export const MAGNETIC_MATERIALS: ChapterMap = {
  bankChapter: "Magnetic Materials",
  notes: "magnetic-materials",
  skills: SKILLS,
  cross: CROSS,
};
