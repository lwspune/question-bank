/**
 * MHT-CET Physics Optics (Ray): each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. Its Learn chapter is Class 11 Optics, which MHT-CET's course carries.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const op = learnChapter("optics");
const MIRRORS = op("C02", "Reflection and the mirror equation");
const REFRACTION = op("C03", "Refraction");
const TIR = op("C04", "Total internal reflection");
const LENSES = op("C05", "Spherical surfaces and lenses");
const PRISMS = op("C06", "Prisms and dispersion");
const DEFECTS = op("C07", "Defects of lenses");
const INSTRUMENTS = op("C08", "Optical instruments");

export const RAY_OPTICS: ChapterMap = {
  bankChapter: "Optics (Ray)",
  notes: "ray-optics",
  skills: {
    "cetp-ro-mirrors": [MIRRORS],
    "cetp-ro-snell": [REFRACTION],
    "cetp-ro-apparent-depth": [REFRACTION],
    "cetp-ro-total-internal-reflection": [TIR],
    "cetp-ro-prism-deviation": [PRISMS],
    "cetp-ro-dispersion": [PRISMS, DEFECTS],
    "cetp-ro-lens-formula": [LENSES],
    "cetp-ro-lensmaker-power": [LENSES],
    "cetp-ro-instruments": [INSTRUMENTS],
  },
  cross: [],
};
