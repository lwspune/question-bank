import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Wave Optics (10 q, 2023-2026): four thin subtopics become one page.
 * Every key re-derived 2026-12-15: all 10 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Wave Optics",
  order: ["Wavefronts, Interference, Diffraction and Polarisation"],
  bySubtopic: {
    "Wavefronts, Interference, Diffraction and Polarisation": [
      "Refraction and Reflection of Plane Waves",
      "Interference and Young's Experiment",
      "Diffraction",
      "Polarisation",
    ],
  },
  expected: { "Wavefronts, Interference, Diffraction and Polarisation": 10 },
  total: 10,
};
export default plan;
