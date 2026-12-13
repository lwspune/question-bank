/**
 * MHT-CET Physics Dual Nature of Radiation and Matter: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC
 * Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { DE_BROGLIE_ORBITS } from "./atoms-nuclei";

const dn = learnChapter("dual-nature");
const MOMENTUM = dn("C02", "Photon momentum and wave-particle duality");
const PHOTOELECTRIC = dn("C03", "The photoelectric effect");
const EINSTEIN = dn("C04", "Einstein's photoelectric equation");
const STOPPING = dn("C05", "Stopping potential against frequency");
const DE_BROGLIE = dn("C06", "The de Broglie wavelength");
const ACCELERATED = dn("C07", "Wavelength from energy and accelerating voltage");

export const DUAL_NATURE: ChapterMap = {
  bankChapter: "Dual Nature of Radiation and Matter",
  notes: "dual-nature-of-radiation-and-matter",
  skills: {
    "cetp-dn-photoelectric-laws": [PHOTOELECTRIC],
    "cetp-dn-einstein-equation": [EINSTEIN],
    "cetp-dn-two-readings": [EINSTEIN, STOPPING],
    "cetp-dn-photoelectric-graphs": [STOPPING],
    "cetp-dn-wavelength-and-energy": [DE_BROGLIE, MOMENTUM],
    "cetp-dn-accelerated-electron": [ACCELERATED],
    "cetp-dn-bohr-orbit-waves": [DE_BROGLIE_ORBITS],
  },
  cross: [],
};
