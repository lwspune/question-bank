/**
 * HSC Chemistry Chemical Kinetics: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ADSORPTION_CATALYSIS, CONCENTRATION, DECAY_LAW, KINETIC_THEORY } from "./basics";

const ck = learnChapter("chemical-kinetics");
const RATE = ck("C01", "Rate of a reaction");
const RATE_LAW = ck("C02", "Rate law and order");
const MOLECULARITY = ck("C03", "Molecularity and mechanism");
const FIRST_ORDER = ck("C04", "First order integrated rate law");
const ZERO_ORDER = ck("C05", "Zero order reactions");
const HALF_LIFE = ck("C06", "Half life of first order reactions");
const K_UNITS = ck("C07", "Units of k and pseudo first order");
const COLLISION = ck("C08", "Collision theory and activation energy");
const ARRHENIUS = ck("C09", "The Arrhenius equation");
const CATALYST = ck("C10", "Effect of a catalyst");

const SKILLS: ChapterMap["skills"] = {
  "hsccck-average-instantaneous": [RATE],
  "hsccck-rate-stoichiometry": [RATE],
  "hsccck-rate-law": [RATE_LAW],
  "hsccck-order": [RATE_LAW],
  "hsccck-rate-constant": [RATE_LAW, K_UNITS],
  "hsccck-elementary-molecularity": [MOLECULARITY],
  "hsccck-order-vs-molecularity": [MOLECULARITY, RATE_LAW],
  "hsccck-rate-determining-step": [MOLECULARITY],
  "hsccck-first-order": [FIRST_ORDER],
  "hsccck-half-life": [HALF_LIFE, ZERO_ORDER],
  "hsccck-zero-order": [ZERO_ORDER],
  "hsccck-k-units": [K_UNITS],
  "hsccck-successful-collisions": [COLLISION],
  "hsccck-activation-energy": [COLLISION],
  "hsccck-arrhenius": [ARRHENIUS],
  "hsccck-two-temperatures": [ARRHENIUS],
  "hsccck-temperature-effect": [ARRHENIUS, COLLISION],
  "hsccck-catalyst-pathway": [CATALYST],
  "hsccck-catalyst-graph": [CATALYST],
};

/** skill <- needs: Class 11 concentration, gases, decay and catalysis -> kinetics. */
const CROSS: CrossLink[] = [
  { skill: RATE, needs: CONCENTRATION }, // rate in mol L⁻¹ s⁻¹
  { skill: COLLISION, needs: KINETIC_THEORY }, // molecules in motion, energy spread
  { skill: HALF_LIFE, needs: DECAY_LAW }, // radioactive decay is first order
  { skill: CATALYST, needs: ADSORPTION_CATALYSIS },
];

export const CHEMICAL_KINETICS: ChapterMap = {
  bankChapter: "Chemical Kinetics",
  notes: "chemical-kinetics",
  skills: SKILLS,
  cross: CROSS,
};
