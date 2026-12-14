import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Atoms (10 q, 2023-2026): four thin subtopics become one page.
 * Every key re-derived 2026-12-15: all 10 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Atoms",
  order: ["Rutherford's Model, Bohr's Model and Hydrogen Spectra"],
  bySubtopic: {
    "Rutherford's Model, Bohr's Model and Hydrogen Spectra": [
      "Alpha-Particle Scattering and Rutherford's Model",
      "Bohr Model of the Hydrogen Atom",
      "Line Spectra of the Hydrogen Atom",
      "Atomic Spectra",
    ],
  },
  expected: { "Rutherford's Model, Bohr's Model and Hydrogen Spectra": 10 },
  total: 10,
};
export default plan;
