/**
 * HSC Physics Oscillations: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { BAR_MAGNET, DIFFERENTIATION, ENERGY_CONSERVATION, GRAVITY_G, NEWTONS_LAWS, STRESS_STRAIN, UCM } from "./basics";

const os = learnChapter("oscillations");
const LINEAR_SHM = os("C01", "Linear simple harmonic motion");
const SHM_EQUATION = os("C02", "The S.H.M. equation");
const VELOCITY_ACCELERATION = os("C03", "Velocity and acceleration in S.H.M.");
const REFERENCE_CIRCLE = os("C04", "Reference circle and phase");
const POSITION_TIME = os("C05", "Position and time in S.H.M.");
const GRAPHS = os("C06", "Graphs of S.H.M.");
const ENERGY = os("C07", "Energy in S.H.M.");
const PENDULUM = os("C08", "Simple pendulum");
const SECONDS_PENDULUM = os("C09", "Second's pendulum");
const ANGULAR_SHM = os("C10", "Angular S.H.M. and a vibrating magnet");
const DAMPED = os("C11", "Damped and forced oscillations");
const COMPOSITION = os("C12", "Composition of two S.H.M.s");
// The same class, another chapter: τ = Iα.
const TORQUE_12: SkillRef = { chapter: "rotational-dynamics", code: "C10", title: "Torque and angular momentum" };

const SKILLS: ChapterMap["skills"] = {
  "hscpos-periodic": [LINEAR_SHM],
  "hscpos-linear-shm": [LINEAR_SHM],
  "hscpos-diff-eq": [SHM_EQUATION, DIFFERENTIATION],
  "hscpos-expressions": [VELOCITY_ACCELERATION, DIFFERENTIATION],
  "hscpos-max-values": [VELOCITY_ACCELERATION],
  "hscpos-time": [POSITION_TIME],
  "hscpos-amplitude-period": [SHM_EQUATION],
  "hscpos-spring": [SHM_EQUATION],
  "hscpos-reference-circle": [REFERENCE_CIRCLE, UCM],
  "hscpos-phase": [REFERENCE_CIRCLE],
  "hscpos-graphs": [GRAPHS],
  "hscpos-resultant": [COMPOSITION],
  "hscpos-special-cases": [COMPOSITION],
  "hscpos-ke-pe": [ENERGY],
  "hscpos-total-energy": [ENERGY],
  "hscpos-energy-share": [ENERGY],
  "hscpos-pendulum-period": [PENDULUM],
  "hscpos-seconds-pendulum": [SECONDS_PENDULUM],
  "hscpos-pendulum-laws": [PENDULUM],
  "hscpos-angular-shm": [ANGULAR_SHM],
  "hscpos-magnet": [ANGULAR_SHM, BAR_MAGNET],
  "hscpos-damped": [DAMPED],
  "hscpos-free-forced": [DAMPED],
};

/** skill <- needs: Class 11 mechanics (and rotational dynamics) -> oscillations. */
const CROSS: CrossLink[] = [
  { skill: LINEAR_SHM, needs: NEWTONS_LAWS }, // F = -kx with F = ma
  { skill: LINEAR_SHM, needs: STRESS_STRAIN }, // Hooke's law
  { skill: SHM_EQUATION, needs: DIFFERENTIATION },
  { skill: REFERENCE_CIRCLE, needs: UCM },
  { skill: ENERGY, needs: ENERGY_CONSERVATION },
  { skill: PENDULUM, needs: GRAVITY_G },
  { skill: ANGULAR_SHM, needs: TORQUE_12 },
  { skill: ANGULAR_SHM, needs: BAR_MAGNET },
];

export const OSCILLATIONS: ChapterMap = {
  bankChapter: "Oscillations",
  notes: "oscillations",
  skills: SKILLS,
  cross: CROSS,
};
