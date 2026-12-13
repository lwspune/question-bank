/**
 * HSC Physics Rotational Dynamics: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { CENTRE_OF_MASS, CROSS_PRODUCT, ENERGY_CONSERVATION, KINDS_OF_FORCE, MOMENTUM, NEWTONS_LAWS, RESOLVING, STRAIGHT_LINE, TORQUE_11, UCM, WORK_ENERGY } from "./basics";

const rd = learnChapter("rotational-dynamics");
const ANGULAR = rd("C01", "Angular velocity and acceleration");
const CENTRIPETAL = rd("C02", "Centripetal and centrifugal force");
const FLAT_ROAD = rd("C03", "Vehicle on a flat curved road");
const BANKING = rd("C04", "Banking of roads");
const CONICAL = rd("C05", "Conical pendulum and well of death");
const VERTICAL = rd("C06", "Vertical circular motion");
const MOI = rd("C07", "Moment of inertia and radius of gyration");
const ROT_KE = rd("C08", "Rotational kinetic energy");
const AXES = rd("C09", "Parallel and perpendicular axes");
const TORQUE = rd("C10", "Torque and angular momentum");
const CONSERVATION = rd("C11", "Conservation of angular momentum");
const ROLLING = rd("C12", "Rolling motion");

const SKILLS: ChapterMap["skills"] = {
  "hscprd-angular-velocity": [ANGULAR],
  "hscprd-centripetal": [CENTRIPETAL],
  "hscprd-centrifugal": [CENTRIPETAL],
  "hscprd-angular-kinematics": [ANGULAR, STRAIGHT_LINE],
  "hscprd-level-road": [FLAT_ROAD],
  "hscprd-well-of-death": [CONICAL],
  "hscprd-banking": [BANKING],
  "hscprd-conical-pendulum": [CONICAL],
  "hscprd-critical-speeds": [VERTICAL],
  "hscprd-vertical-tension": [VERTICAL],
  "hscprd-vertical-energy": [VERTICAL, ENERGY_CONSERVATION],
  "hscprd-moi-definition": [MOI],
  "hscprd-ring-disc": [MOI],
  "hscprd-radius-gyration": [MOI],
  "hscprd-rotational-ke": [ROT_KE],
  "hscprd-parallel-axes": [AXES],
  "hscprd-perpendicular-axes": [AXES],
  "hscprd-diameter-tangent": [AXES],
  "hscprd-angular-momentum": [TORQUE, CROSS_PRODUCT],
  "hscprd-torque-ialpha": [TORQUE],
  "hscprd-work-power": [TORQUE, WORK_ENERGY],
  "hscprd-conservation-law": [CONSERVATION],
  "hscprd-conservation-numericals": [CONSERVATION],
  "hscprd-rolling-ke": [ROLLING],
  "hscprd-rolling-incline": [ROLLING, ENERGY_CONSERVATION],
};

/** skill <- needs: Class 11 mechanics -> rotational dynamics. */
const CROSS: CrossLink[] = [
  { skill: ANGULAR, needs: UCM },
  { skill: CENTRIPETAL, needs: NEWTONS_LAWS },
  { skill: CENTRIPETAL, needs: UCM },
  { skill: FLAT_ROAD, needs: KINDS_OF_FORCE }, // friction supplies the centripetal force
  { skill: BANKING, needs: RESOLVING },
  { skill: VERTICAL, needs: ENERGY_CONSERVATION },
  { skill: MOI, needs: CENTRE_OF_MASS },
  { skill: ROT_KE, needs: WORK_ENERGY },
  { skill: TORQUE, needs: TORQUE_11 },
  { skill: TORQUE, needs: CROSS_PRODUCT },
  { skill: CONSERVATION, needs: MOMENTUM },
];

export const ROTATIONAL_DYNAMICS: ChapterMap = {
  bankChapter: "Rotational Dynamics",
  notes: "rotational-dynamics",
  skills: SKILLS,
  cross: CROSS,
};
