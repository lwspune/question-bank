import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Electromagnetic Induction (16 q, 2023-2026), re-cut for /notes from four
 * subtopics into two pages: Faraday's and Lenz's laws with motional emf, then inductance.
 * Every key re-derived 2026-12-15: 15 agree. 79c8de53 (2024 Q11, crest emf M*w*I0) works out to
 * 50*pi = 157 V, not among the options; NTA keys 100 V. It already carries a notice and is grace
 * in mocks; the key is kept and it is never featured.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Electromagnetic Induction",
  order: ["Faraday's Law, Lenz's Law and Motional EMF", "Self and Mutual Inductance"],
  bySubtopic: {
    "Faraday's Law, Lenz's Law and Motional EMF": ["Magnetic Flux and Faraday's Law", "Lenz's Law and Conservation of Energy", "Motional Electromotive Force"],
    "Self and Mutual Inductance": ["Inductance"],
  },
  expected: { "Faraday's Law, Lenz's Law and Motional EMF": 10, "Self and Mutual Inductance": 6 },
  total: 16,
};
export default plan;
