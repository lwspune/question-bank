/**
 * HSC Physics Structure of Atoms and Nuclei: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { COULOMB, INTEGRATION } from "./basics";

const an = learnChapter("atoms-nuclei");
const MODELS = an("C01", "Thomson's and Rutherford's models");
const POSTULATES = an("C02", "Bohr's postulates");
const ORBITS = an("C03", "Radius and speed in Bohr orbits");
const ENERGY_LEVELS = an("C04", "Energy levels of hydrogen");
const SPECTRUM = an("C05", "The hydrogen spectrum");
const NUCLEUS = an("C06", "Constituents and size of the nucleus");
const BINDING = an("C07", "Mass defect and binding energy");
const DECAY = an("C08", "Alpha, beta and gamma decay");
const DECAY_LAW = an("C09", "The law of radioactive decay");
const HALF_LIFE = an("C10", "Half-life and mean life");
const FISSION_FUSION = an("C11", "Fission, fusion and reactors");
// The same class, other chapters.
const SYSTEM_ENERGY: SkillRef = { chapter: "electrostatics-12", code: "C08", title: "Potential energy of a system of charges" };
const ANGULAR_MOMENTUM: SkillRef = { chapter: "rotational-dynamics", code: "C10", title: "Torque and angular momentum" };
const CENTRIPETAL: SkillRef = { chapter: "rotational-dynamics", code: "C02", title: "Centripetal and centrifugal force" };
const PHOTON_ENERGY: SkillRef = { chapter: "dual-nature", code: "C01", title: "Photons and their energy" };

const SKILLS: ChapterMap["skills"] = {
  "hscpan-geiger-marsden": [MODELS],
  "hscpan-rutherford-model": [MODELS],
  "hscpan-postulates": [POSTULATES],
  "hscpan-orbit-radius": [ORBITS],
  "hscpan-revolution": [ORBITS],
  "hscpan-energy": [ENERGY_LEVELS],
  "hscpan-spectral-formula": [SPECTRUM],
  "hscpan-series": [SPECTRUM, ENERGY_LEVELS],
  "hscpan-wavelengths": [SPECTRUM],
  "hscpan-constituents": [NUCLEUS],
  "hscpan-nuclear-size": [NUCLEUS],
  "hscpan-mass-defect": [BINDING],
  "hscpan-be-per-nucleon": [BINDING],
  "hscpan-decay-types": [DECAY],
  "hscpan-q-value": [DECAY, BINDING],
  "hscpan-decay-law": [DECAY_LAW],
  "hscpan-half-life": [HALF_LIFE],
  "hscpan-activity": [DECAY_LAW, HALF_LIFE],
  "hscpan-fission": [FISSION_FUSION],
  "hscpan-fusion": [FISSION_FUSION],
};

/** skill <- needs: Class 11 electrostatics and calculus, and Class 12 mechanics and photons -> atoms. */
const CROSS: CrossLink[] = [
  { skill: MODELS, needs: COULOMB },
  { skill: MODELS, needs: SYSTEM_ENERGY }, // distance of closest approach
  { skill: POSTULATES, needs: ANGULAR_MOMENTUM },
  { skill: ORBITS, needs: CENTRIPETAL },
  { skill: ORBITS, needs: COULOMB },
  { skill: ENERGY_LEVELS, needs: SYSTEM_ENERGY },
  { skill: SPECTRUM, needs: PHOTON_ENERGY },
  { skill: DECAY_LAW, needs: INTEGRATION }, // N = N₀e^(−λt) from dN/dt = −λN
];

export const ATOMS_NUCLEI: ChapterMap = {
  bankChapter: "Structure of Atoms and Nuclei",
  notes: "structure-of-atoms-and-nuclei",
  skills: SKILLS,
  cross: CROSS,
};
