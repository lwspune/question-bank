/**
 * MHT-CET Physics Mechanical Properties of Fluids: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC
 * Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const fl = learnChapter("fluids");
const PRESSURE = fl("C01", "Pressure in a fluid");
const SURFACE_TENSION = fl("C03", "Surface tension");
const SURFACE_ENERGY = fl("C04", "Surface energy");
const DROPS = fl("C05", "Drops merging and splitting");
const EXCESS_PRESSURE = fl("C06", "Excess pressure in drops and bubbles");
const CAPILLARITY = fl("C07", "Angle of contact and capillarity");
const VISCOSITY = fl("C08", "Viscosity and Reynolds number");
const TERMINAL = fl("C09", "Stokes' law and terminal velocity");
const CONTINUITY = fl("C10", "Equation of continuity");
const BERNOULLI = fl("C11", "Bernoulli's equation");
const BUOYANCY = fl("C12", "Buoyancy and flotation");

export const MECHANICAL_PROPERTIES_OF_FLUIDS: ChapterMap = {
  bankChapter: "Mechanical Properties of Fluids",
  notes: "mechanical-properties-of-fluids",
  skills: {
    "cetp-fl-pressure-depth-bubble": [PRESSURE],
    "cetp-fl-buoyancy-sinking": [BUOYANCY],
    "cetp-fl-contact-line-force": [SURFACE_TENSION],
    "cetp-fl-film-bubble-work": [SURFACE_ENERGY],
    "cetp-fl-drops-split-merge": [DROPS],
    "cetp-fl-st-molecular-temperature": [SURFACE_TENSION],
    "cetp-fl-drop-bubble-pressure": [EXCESS_PRESSURE],
    "cetp-fl-capillary-rise": [CAPILLARITY],
    "cetp-fl-viscosity-flow-regimes": [VISCOSITY],
    "cetp-fl-terminal-velocity": [TERMINAL],
    "cetp-fl-continuity": [CONTINUITY],
    "cetp-fl-bernoulli": [BERNOULLI],
    "cetp-fl-torricelli": [BERNOULLI, CONTINUITY],
  },
  cross: [],
};
