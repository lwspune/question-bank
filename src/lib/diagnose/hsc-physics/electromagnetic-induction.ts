/**
 * HSC Physics Electromagnetic Induction: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { DOT_PRODUCT, EARTH_MAGNETISM, ENERGY_CONSERVATION, INTEGRATION } from "./basics";

const emi = learnChapter("electromagnetic-induction");
const FARADAY = emi("C01", "Magnetic flux and Faraday's law");
const LENZ = emi("C02", "Lenz's law");
const STATIONARY_COIL = emi("C03", "Emf in a stationary coil");
const MOTIONAL = emi("C04", "Motional emf");
const ROTATING_ROD = emi("C05", "A rotating rod and the Faraday disc");
const GENERATORS = emi("C06", "Generators and back emf");
const EDDY = emi("C07", "Eddy currents");
const SELF_INDUCTANCE = emi("C08", "Self-inductance");
const INDUCTOR_COMBINATION = emi("C09", "Inductors in series and parallel");
const INDUCTOR_ENERGY = emi("C10", "Energy stored in an inductor");
const MUTUAL = emi("C11", "Mutual inductance");
const COUPLING = emi("C12", "The coefficient of coupling");
const TRANSFORMER = emi("C13", "The transformer");
// The same class, other chapters.
const LORENTZ: SkillRef = { chapter: "magnetic-fields-current", code: "C01", title: "Magnetic force on a moving charge" };
const SOLENOID: SkillRef = { chapter: "magnetic-fields-current", code: "C11", title: "Solenoid and toroid" };
const ANGULAR: SkillRef = { chapter: "rotational-dynamics", code: "C01", title: "Angular velocity and acceleration" };

const SKILLS: ChapterMap["skills"] = {
  "hscpem-faraday-laws": [FARADAY],
  "hscpem-flux": [FARADAY, DOT_PRODUCT],
  "hscpem-average-emf": [FARADAY],
  "hscpem-lenz-law": [LENZ],
  "hscpem-lenz-energy": [LENZ],
  "hscpem-sliding-rod": [MOTIONAL],
  "hscpem-earth-field": [MOTIONAL, EARTH_MAGNETISM],
  "hscpem-rotating-rod": [ROTATING_ROD],
  "hscpem-flux-must-change": [FARADAY],
  "hscpem-solenoid-coil": [STATIONARY_COIL, SOLENOID],
  "hscpem-ac-generator": [GENERATORS],
  "hscpem-back-emf": [GENERATORS],
  "hscpem-eddy-currents": [EDDY],
  "hscpem-eddy-uses": [EDDY],
  "hscpem-self-inductance": [SELF_INDUCTANCE],
  "hscpem-solenoid-inductance": [SELF_INDUCTANCE, SOLENOID],
  "hscpem-magnetic-energy": [INDUCTOR_ENERGY],
  "hscpem-inductor-combination": [INDUCTOR_COMBINATION],
  "hscpem-mutual-inductance": [MUTUAL],
  "hscpem-coupling": [COUPLING],
  "hscpem-transformer": [TRANSFORMER],
  "hscpem-step-up-down": [TRANSFORMER],
};

/** skill <- needs: Class 11 vectors and energy, and Class 12 fields and rotation -> induction. */
const CROSS: CrossLink[] = [
  { skill: FARADAY, needs: DOT_PRODUCT }, // φ = B·A
  { skill: LENZ, needs: ENERGY_CONSERVATION },
  { skill: STATIONARY_COIL, needs: SOLENOID },
  { skill: MOTIONAL, needs: LORENTZ },
  { skill: GENERATORS, needs: ANGULAR }, // e = NBAω sin ωt
  { skill: SELF_INDUCTANCE, needs: SOLENOID },
  { skill: INDUCTOR_ENERGY, needs: INTEGRATION },
];

export const ELECTROMAGNETIC_INDUCTION: ChapterMap = {
  bankChapter: "Electromagnetic Induction",
  notes: "electromagnetic-induction",
  skills: SKILLS,
  cross: CROSS,
};
