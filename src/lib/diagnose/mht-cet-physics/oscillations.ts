/**
 * MHT-CET Physics Oscillations: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BAR_MAGNET } from "./basics";

const os = learnChapter("oscillations");
const LINEAR_SHM = os("C01", "Linear simple harmonic motion");
const SHM_EQUATION = os("C02", "The S.H.M. equation");
const VELOCITY = os("C03", "Velocity and acceleration in S.H.M.");
const PHASE = os("C04", "Reference circle and phase");
const POSITION_TIME = os("C05", "Position and time in S.H.M.");
const ENERGY = os("C07", "Energy in S.H.M.");
const PENDULUM = os("C08", "Simple pendulum");
const SECONDS_PENDULUM = os("C09", "Second's pendulum");
const ANGULAR_SHM = os("C10", "Angular S.H.M. and a vibrating magnet");
const DAMPED = os("C11", "Damped and forced oscillations");

export const OSCILLATIONS: ChapterMap = {
  bankChapter: "Oscillations",
  notes: "oscillations",
  skills: {
    "cetp-osc-velocity-displacement": [VELOCITY],
    "cetp-osc-phase-and-time": [PHASE, POSITION_TIME],
    "cetp-osc-forces-and-damping": [LINEAR_SHM, DAMPED],
    "cetp-osc-spring-mass-period": [SHM_EQUATION],
    "cetp-osc-spring-combinations": [SHM_EQUATION],
    "cetp-osc-other-shm-systems": [SHM_EQUATION, ANGULAR_SHM, BAR_MAGNET],
    "cetp-osc-ke-pe-split": [ENERGY],
    "cetp-osc-total-energy": [ENERGY],
    "cetp-osc-pendulum-period": [PENDULUM, SECONDS_PENDULUM],
    "cetp-osc-effective-g": [PENDULUM],
    "cetp-osc-pendulum-speed-tension": [PENDULUM, ENERGY],
  },
  cross: [],
};
