/**
 * MHT-CET Physics Rotational Dynamics: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { CENTRE_OF_MASS, VECTOR_PRODUCT } from "./basics";

const rd = learnChapter("rotational-dynamics");
const ANGULAR = rd("C01", "Angular velocity and acceleration");
const CENTRIPETAL = rd("C02", "Centripetal and centrifugal force");
export const FLAT_ROAD = rd("C03", "Vehicle on a flat curved road");
export const BANKING = rd("C04", "Banking of roads");
const CONICAL = rd("C05", "Conical pendulum and well of death");
export const VERTICAL = rd("C06", "Vertical circular motion");
const MOMENT_OF_INERTIA = rd("C07", "Moment of inertia and radius of gyration");
const ROTATIONAL_KE = rd("C08", "Rotational kinetic energy");
const AXES = rd("C09", "Parallel and perpendicular axes");
const TORQUE = rd("C10", "Torque and angular momentum");
const CONSERVATION = rd("C11", "Conservation of angular momentum");
const ROLLING = rd("C12", "Rolling motion");

export const ROTATIONAL_DYNAMICS: ChapterMap = {
  bankChapter: "Rotational Dynamics",
  notes: "rotational-dynamics",
  skills: {
    "cetp-angular-velocity": [ANGULAR],
    "cetp-angular-kinematics": [ANGULAR],
    "cetp-tangential-centripetal": [ANGULAR, CENTRIPETAL],
    "cetp-centripetal-force": [CENTRIPETAL, FLAT_ROAD],
    "cetp-banking-conical": [BANKING, CONICAL],
    "cetp-vertical-circle": [VERTICAL],
    "cetp-standard-mi": [MOMENT_OF_INERTIA],
    "cetp-radius-of-gyration": [MOMENT_OF_INERTIA],
    "cetp-mi-scaling": [MOMENT_OF_INERTIA],
    "cetp-parallel-axis": [AXES],
    "cetp-perpendicular-axis": [AXES],
    "cetp-composite-bodies": [MOMENT_OF_INERTIA, AXES],
    "cetp-centre-of-mass": [CENTRE_OF_MASS],
    "cetp-torque": [TORQUE, VECTOR_PRODUCT],
    "cetp-angular-momentum-relations": [TORQUE, ROTATIONAL_KE],
    "cetp-conservation-of-l": [CONSERVATION],
    "cetp-rotational-ke": [ROTATIONAL_KE],
    "cetp-rolling-energy": [ROLLING],
    "cetp-rolling-incline": [ROLLING],
  },
  cross: [],
};
