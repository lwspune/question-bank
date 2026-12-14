import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Electromagnetic Waves (15 q, 2023-2026), re-cut for /notes into two pages:
 * displacement current with the waves' properties, then the spectrum.
 * Every key re-derived 2026-12-15: all 15 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Electromagnetic Waves",
  order: ["Displacement Current and Electromagnetic Waves", "The Electromagnetic Spectrum: Order, Uses and Sources"],
  bySubtopic: {
    "Displacement Current and Electromagnetic Waves": ["Displacement Current", "Electromagnetic Waves and their Properties"],
    "The Electromagnetic Spectrum: Order, Uses and Sources": ["Electromagnetic Spectrum"],
  },
  expected: { "Displacement Current and Electromagnetic Waves": 11, "The Electromagnetic Spectrum: Order, Uses and Sources": 4 },
  total: 15,
};
export default plan;
