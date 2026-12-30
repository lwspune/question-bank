/**
 * HSC Physics Wave Optics: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { INSTRUMENTS, NATURE_OF_LIGHT, REFLECTION, REFRACTION } from "./basics";

const wo = learnChapter("wave-optics");
const HUYGENS = wo("C01", "Wavefronts and Huygens' principle");
const HUYGENS_REFLECTION = wo("C02", "Reflection by Huygens' principle");
const HUYGENS_REFRACTION = wo("C03", "Refraction by Huygens' principle");
const OPTICAL_PATH = wo("C04", "Optical path length");
const MALUS = wo("C06", "Polarization and Malus' law");
const BREWSTER = wo("C07", "Brewster's law");
const COHERENT = wo("C08", "Coherent sources and conditions for interference");
const YDSE = wo("C09", "Young's double slit experiment");
const INTENSITY = wo("C10", "Intensity in an interference pattern");
const BIPRISM = wo("C12", "Fresnel's biprism");
const SINGLE_SLIT = wo("C13", "Diffraction at a single slit");
const CENTRAL_MAXIMUM = wo("C14", "Width of the central maximum");
const RESOLVING = wo("C15", "Resolving power");
// The same class, another chapter: superposition of two waves.
const SUPERPOSITION: SkillRef = { chapter: "superposition-of-waves", code: "C04", title: "Superposition and interference" };

const SKILLS: ChapterMap["skills"] = {
  "hscpwo-wavefront": [HUYGENS, NATURE_OF_LIGHT],
  "hscpwo-huygens-principle": [HUYGENS],
  // Learn has no lesson on the Doppler effect of light: the nearest basic is what light is.
  "hscpwo-doppler": [NATURE_OF_LIGHT],
  "hscpwo-reflection-laws": [HUYGENS_REFLECTION],
  "hscpwo-refraction-laws": [HUYGENS_REFRACTION],
  "hscpwo-wavelength-medium": [HUYGENS_REFRACTION, REFRACTION],
  "hscpwo-malus": [MALUS],
  "hscpwo-brewster": [BREWSTER],
  "hscpwo-polarization-methods": [MALUS],
  "hscpwo-coherent-conditions": [COHERENT],
  "hscpwo-ydse": [YDSE],
  "hscpwo-biprism": [BIPRISM],
  "hscpwo-intensity-optical-path": [INTENSITY, OPTICAL_PATH],
  "hscpwo-fresnel-fraunhofer": [SINGLE_SLIT],
  "hscpwo-interference-vs-diffraction": [SINGLE_SLIT, YDSE],
  "hscpwo-single-slit": [SINGLE_SLIT, CENTRAL_MAXIMUM],
  "hscpwo-rayleigh-microscope": [RESOLVING],
  "hscpwo-telescope": [RESOLVING],
};

/** skill <- needs: Class 11 optics (and superposition) -> wave optics. */
const CROSS: CrossLink[] = [
  { skill: HUYGENS, needs: NATURE_OF_LIGHT },
  { skill: HUYGENS_REFLECTION, needs: REFLECTION },
  { skill: HUYGENS_REFRACTION, needs: REFRACTION },
  { skill: COHERENT, needs: SUPERPOSITION },
  { skill: RESOLVING, needs: INSTRUMENTS },
];

export const WAVE_OPTICS: ChapterMap = {
  bankChapter: "Wave Optics",
  notes: "wave-optics",
  skills: SKILLS,
  cross: CROSS,
};
