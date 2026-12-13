/**
 * MHT-CET Physics Magnetic Fields Due to Electric Current: each /notes concept -> the Learn skills
 * a question tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC
 * Physics' (shared). Electromagnetic Induction uses the force on a wire, so it is exported.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { AMMETER } from "./current-electricity";

const mf = learnChapter("magnetic-fields-current");
const LORENTZ = mf("C01", "Magnetic force on a moving charge");
const CIRCULAR = mf("C02", "Circular and helical motion in a field");
const CYCLOTRON = mf("C03", "The cyclotron");
export const FORCE_ON_WIRE = mf("C04", "Force on a current-carrying wire");
const STRAIGHT_WIRE = mf("C05", "Biot-Savart law and a long straight wire");
const LOOP = mf("C06", "Field of a circular loop and an arc");
const PARALLEL = mf("C07", "Force between parallel currents");
const DIPOLE_MOMENT = mf("C08", "Magnetic dipole moment of a loop");
const GALVANOMETER = mf("C09", "Torque on a coil and the moving coil galvanometer");
const AMPERE = mf("C10", "Ampere's circuital law");
const SOLENOID = mf("C11", "Solenoid and toroid");

export const MAGNETIC_FIELDS: ChapterMap = {
  bankChapter: "Magnetic Fields Due to Electric Current",
  notes: "magnetic-fields-due-to-electric-current",
  skills: {
    "cetp-mag-lorentz-force": [LORENTZ],
    "cetp-mag-circular-motion": [CIRCULAR, CYCLOTRON],
    "cetp-mag-force-on-wire": [FORCE_ON_WIRE],
    "cetp-mag-parallel-wires": [PARALLEL],
    "cetp-mag-moment-and-torque": [DIPOLE_MOMENT, GALVANOMETER],
    "cetp-mag-galvanometer-shunt": [GALVANOMETER, AMMETER],
    "cetp-mag-straight-wire-field": [STRAIGHT_WIRE],
    "cetp-mag-circular-coil-field": [LOOP],
    "cetp-mag-arcs-composite": [LOOP, STRAIGHT_WIRE],
    "cetp-mag-solenoid-toroid": [SOLENOID, AMPERE],
  },
  cross: [],
};
