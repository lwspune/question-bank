import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Dual Nature of Radiation and Matter (13 q, 2023-2026), re-cut for /notes into
 * two pages: photons and the photoelectric effect, then matter waves.
 * Every key re-derived 2026-12-15: all 13 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Dual Nature of Radiation and Matter",
  order: ["Photons and the Photoelectric Effect", "Matter Waves and the de Broglie Wavelength"],
  bySubtopic: {
    "Photons and the Photoelectric Effect": ["Photoelectric Effect and its Experimental Study", "Einstein's Photoelectric Equation and the Photon"],
    "Matter Waves and the de Broglie Wavelength": ["Wave Nature of Matter"],
  },
  expected: { "Photons and the Photoelectric Effect": 8, "Matter Waves and the de Broglie Wavelength": 5 },
  total: 13,
};
export default plan;
