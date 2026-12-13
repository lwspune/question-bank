/**
 * MHT-CET Chemistry Chemical Kinetics: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const kin = learnChapter("chemical-kinetics");
const RATE = kin("C01", "Rate of a reaction");
const RATE_LAW = kin("C02", "Rate law and order");
const MECHANISM = kin("C03", "Molecularity and mechanism");
const FIRST_ORDER = kin("C04", "First order integrated rate law");
const ZERO_ORDER = kin("C05", "Zero order reactions");
const HALF_LIFE = kin("C06", "Half life of first order reactions");
const UNITS_OF_K = kin("C07", "Units of k and pseudo first order");
const COLLISION = kin("C08", "Collision theory and activation energy");
const ARRHENIUS = kin("C09", "The Arrhenius equation");
const CATALYST = kin("C10", "Effect of a catalyst");

export const CHEMICAL_KINETICS: ChapterMap = {
  bankChapter: "Chemical Kinetics",
  notes: "chemical-kinetics",
  skills: {
    "cetkin-average-rate-and-stoichiometric-relations": [RATE],
    "cetkin-rate-expression-and-reading-the-equation": [RATE],
    "cetkin-rate-law-and-order": [RATE_LAW],
    "cetkin-rate-constant-calculations": [RATE_LAW, UNITS_OF_K],
    "cetkin-effect-of-changing-concentration": [RATE_LAW],
    "cetkin-order-vs-molecularity": [MECHANISM],
    "cetkin-zero-order-integrated-law": [ZERO_ORDER],
    "cetkin-zero-order-half-life": [ZERO_ORDER],
    "cetkin-first-order-rate-constant-and-half-life": [HALF_LIFE, UNITS_OF_K],
    "cetkin-first-order-integrated-law": [FIRST_ORDER],
    "cetkin-half-life-counting": [HALF_LIFE],
    "cetkin-rds-and-rate-law-from-mechanism": [MECHANISM],
    "cetkin-intermediates-and-catalysts": [MECHANISM, CATALYST],
    "cetkin-arrhenius-equation-and-plot": [ARRHENIUS],
    "cetkin-two-temperature-form": [ARRHENIUS],
    "cetkin-collision-theory": [COLLISION],
  },
  cross: [],
};
