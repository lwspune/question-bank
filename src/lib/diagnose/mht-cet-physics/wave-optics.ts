/**
 * MHT-CET Physics Wave Optics: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const wo = learnChapter("wave-optics");
const WAVEFRONTS = wo("C01", "Wavefronts and Huygens' principle");
const REFRACTION = wo("C03", "Refraction by Huygens' principle");
const MALUS = wo("C06", "Polarization and Malus' law");
const BREWSTER = wo("C07", "Brewster's law");
const COHERENT = wo("C08", "Coherent sources and conditions for interference");
const YDSE = wo("C09", "Young's double slit experiment");
const INTENSITY = wo("C10", "Intensity in an interference pattern");
const THIN_SHEET = wo("C11", "Shifting the fringes with a thin sheet");
const SINGLE_SLIT = wo("C13", "Diffraction at a single slit");
const CENTRAL_MAXIMUM = wo("C14", "Width of the central maximum");
const RESOLVING = wo("C15", "Resolving power");

export const WAVE_OPTICS: ChapterMap = {
  bankChapter: "Wave Optics",
  notes: "wave-optics",
  skills: {
    "cetp-huygens": [WAVEFRONTS, REFRACTION],
    "cetp-coherence": [COHERENT],
    "cetp-fringe-width": [YDSE],
    "cetp-fringe-positions": [YDSE],
    "cetp-sheet-shift": [THIN_SHEET],
    "cetp-intensity-phase": [INTENSITY],
    "cetp-unequal-sources": [INTENSITY],
    "cetp-single-slit-minima": [SINGLE_SLIT, CENTRAL_MAXIMUM],
    "cetp-secondary-maxima": [SINGLE_SLIT],
    "cetp-resolving-power": [RESOLVING],
    "cetp-malus": [MALUS],
    "cetp-brewster": [BREWSTER],
  },
  cross: [],
};
