/**
 * HSC Physics Dual Nature of Radiation and Matter: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { EM_SPECTRUM, MOMENTUM, WORK_ENERGY } from "./basics";

const dn = learnChapter("dual-nature");
const PHOTON_ENERGY = dn("C01", "Photons and their energy");
const PHOTON_MOMENTUM = dn("C02", "Photon momentum and wave-particle duality");
const PHOTOELECTRIC = dn("C03", "The photoelectric effect");
const EINSTEIN = dn("C04", "Einstein's photoelectric equation");
const STOPPING = dn("C05", "Stopping potential against frequency");
const DE_BROGLIE = dn("C06", "The de Broglie wavelength");
const ACCELERATED = dn("C07", "Wavelength from energy and accelerating voltage");
const DAVISSON_GERMER = dn("C08", "The Davisson-Germer experiment");
// The same class, other chapters.
const POTENTIAL: SkillRef = { chapter: "electrostatics-12", code: "C05", title: "Electric potential" };
const SINGLE_SLIT: SkillRef = { chapter: "wave-optics", code: "C13", title: "Diffraction at a single slit" };

const SKILLS: ChapterMap["skills"] = {
  "hscpdn-pe-definitions": [PHOTOELECTRIC],
  "hscpdn-pe-threshold": [PHOTOELECTRIC, EINSTEIN],
  "hscpdn-pe-setup": [PHOTOELECTRIC],
  "hscpdn-pe-observations": [PHOTOELECTRIC],
  "hscpdn-photon-energy": [PHOTON_ENERGY],
  "hscpdn-einstein-equation": [EINSTEIN],
  "hscpdn-emission-check": [EINSTEIN],
  "hscpdn-stopping-potential": [STOPPING],
  "hscpdn-photon-momentum": [PHOTON_MOMENTUM],
  "hscpdn-photon-count": [PHOTON_ENERGY],
  "hscpdn-duality-radiation": [PHOTON_MOMENTUM],
  "hscpdn-photocell": [PHOTOELECTRIC],
  "hscpdn-photocell-cathode": [EINSTEIN],
  "hscpdn-de-broglie-relation": [DE_BROGLIE],
  "hscpdn-accelerated-electron": [ACCELERATED],
  "hscpdn-de-broglie-compare": [DE_BROGLIE],
  "hscpdn-davisson-germer": [DAVISSON_GERMER],
};

/** skill <- needs: Class 11 waves and mechanics, and Class 12 potential and diffraction -> dual nature. */
const CROSS: CrossLink[] = [
  { skill: PHOTON_ENERGY, needs: EM_SPECTRUM },
  { skill: PHOTON_MOMENTUM, needs: MOMENTUM },
  { skill: STOPPING, needs: POTENTIAL },
  { skill: ACCELERATED, needs: WORK_ENERGY }, // eV = ½mv²
  { skill: DAVISSON_GERMER, needs: SINGLE_SLIT }, // electrons diffract like light
];

export const DUAL_NATURE: ChapterMap = {
  bankChapter: "Dual Nature of Radiation and Matter",
  notes: "dual-nature-of-radiation-and-matter",
  skills: SKILLS,
  cross: CROSS,
};
