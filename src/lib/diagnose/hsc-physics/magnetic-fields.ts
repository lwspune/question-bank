/**
 * HSC Physics Magnetic Fields due to Electric Current: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { BAR_MAGNET, CROSS_PRODUCT, CURRENT_DRIFT, INTEGRATION, TORQUE_11, UCM } from "./basics";

const mf = learnChapter("magnetic-fields-current");
const LORENTZ = mf("C01", "Magnetic force on a moving charge");
const CIRCULAR = mf("C02", "Circular and helical motion in a field");
const CYCLOTRON = mf("C03", "The cyclotron");
const WIRE_FORCE = mf("C04", "Force on a current-carrying wire");
const BIOT_SAVART = mf("C05", "Biot-Savart law and a long straight wire");
const LOOP_ARC = mf("C06", "Field of a circular loop and an arc");
const PARALLEL = mf("C07", "Force between parallel currents");
const DIPOLE_MOMENT = mf("C08", "Magnetic dipole moment of a loop");
const GALVANOMETER = mf("C09", "Torque on a coil and the moving coil galvanometer");
const AMPERE = mf("C10", "Ampere's circuital law");
const SOLENOID = mf("C11", "Solenoid and toroid");

const SKILLS: ChapterMap["skills"] = {
  "hscpmg-lorentz": [LORENTZ, CROSS_PRODUCT],
  "hscpmg-no-work": [LORENTZ],
  "hscpmg-circular": [CIRCULAR],
  "hscpmg-cyclotron-working": [CYCLOTRON],
  "hscpmg-cyclotron-energy": [CYCLOTRON],
  "hscpmg-wire-force": [WIRE_FORCE],
  "hscpmg-closed-circuit": [WIRE_FORCE],
  "hscpmg-loop-torque": [GALVANOMETER],
  "hscpmg-mcg": [GALVANOMETER],
  "hscpmg-mcg-parts": [GALVANOMETER],
  "hscpmg-dipole-moment": [DIPOLE_MOMENT],
  "hscpmg-moment-from-field": [DIPOLE_MOMENT, LOOP_ARC],
  "hscpmg-biot-savart": [BIOT_SAVART],
  "hscpmg-straight-wire": [BIOT_SAVART],
  "hscpmg-arc": [LOOP_ARC],
  "hscpmg-loop-axis": [LOOP_ARC],
  "hscpmg-parallel-force": [PARALLEL],
  "hscpmg-parallel-direction": [PARALLEL],
  "hscpmg-ampere-law": [AMPERE],
  "hscpmg-wire-cable": [AMPERE],
  "hscpmg-solenoid": [SOLENOID],
  "hscpmg-toroid": [SOLENOID],
};

/** skill <- needs: Class 11 vectors, mechanics, current and magnetism -> magnetic fields. */
const CROSS: CrossLink[] = [
  { skill: LORENTZ, needs: CROSS_PRODUCT },
  { skill: CIRCULAR, needs: UCM },
  { skill: WIRE_FORCE, needs: CURRENT_DRIFT }, // the force on the drifting charges
  { skill: BIOT_SAVART, needs: CROSS_PRODUCT },
  { skill: DIPOLE_MOMENT, needs: BAR_MAGNET },
  { skill: GALVANOMETER, needs: TORQUE_11 },
  { skill: AMPERE, needs: INTEGRATION }, // a line integral round the loop
];

export const MAGNETIC_FIELDS: ChapterMap = {
  bankChapter: "Magnetic Fields due to Electric Current",
  notes: "magnetic-fields-due-to-electric-current",
  skills: SKILLS,
  cross: CROSS,
};
