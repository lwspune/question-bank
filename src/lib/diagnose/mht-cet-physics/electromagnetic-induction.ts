/**
 * MHT-CET Physics Electromagnetic Induction: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FORCE_ON_WIRE } from "./magnetic-fields";

const emi = learnChapter("electromagnetic-induction");
const FARADAY = emi("C01", "Magnetic flux and Faraday's law");
const LENZ = emi("C02", "Lenz's law");
const STATIONARY_COIL = emi("C03", "Emf in a stationary coil");
const MOTIONAL = emi("C04", "Motional emf");
const ROTATING = emi("C05", "A rotating rod and the Faraday disc");
export const GENERATORS = emi("C06", "Generators and back emf");
const SELF = emi("C08", "Self-inductance");
const INDUCTOR_COMBOS = emi("C09", "Inductors in series and parallel");
const INDUCTOR_ENERGY = emi("C10", "Energy stored in an inductor");
const MUTUAL = emi("C11", "Mutual inductance");
const COUPLING = emi("C12", "The coefficient of coupling");
export const TRANSFORMER = emi("C13", "The transformer");

export const ELECTROMAGNETIC_INDUCTION: ChapterMap = {
  bankChapter: "Electromagnetic Induction",
  notes: "electromagnetic-induction",
  skills: {
    "cetp-emi-flux-faraday": [FARADAY, STATIONARY_COIL],
    "cetp-emi-lenz": [LENZ],
    "cetp-emi-motional-emf": [MOTIONAL],
    "cetp-emi-motional-force-power": [MOTIONAL, FORCE_ON_WIRE],
    "cetp-emi-rotating-rod-disc": [ROTATING],
    "cetp-emi-self-inductance-definition": [SELF],
    "cetp-emi-solenoid-inductance": [SELF],
    "cetp-emi-inductor-energy-combos": [INDUCTOR_ENERGY, INDUCTOR_COMBOS],
    "cetp-emi-mutual-inductance": [MUTUAL],
    "cetp-emi-coupling": [COUPLING],
    "cetp-emi-transformer-generator": [TRANSFORMER, GENERATORS],
  },
  cross: [],
};
