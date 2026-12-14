import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Electric Charges and Fields (17 q, 2023-2026), re-cut for /notes: six bank
 * subtopics of two to five rows become three teaching pages (charge and Coulomb's law; field,
 * field lines and dipoles; flux and Gauss's law).
 * Every key re-derived 2026-12-15: all 17 agree with NTA's final key.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Electric Charges and Fields",
  order: ["Electric Charge and Coulomb's Law", "Electric Field, Field Lines and Dipoles", "Electric Flux and Gauss's Law"],
  bySubtopic: {
    "Electric Charge and Coulomb's Law": ["Electric Charge and its Basic Properties", "Coulomb's Law and Forces Between Multiple Charges"],
    "Electric Field, Field Lines and Dipoles": ["Electric Field and Field Lines", "Electric Dipole and Dipole in a Uniform Field"],
    "Electric Flux and Gauss's Law": ["Electric Flux and Gauss's Law", "Applications of Gauss's Law"],
  },
  expected: { "Electric Charge and Coulomb's Law": 7, "Electric Field, Field Lines and Dipoles": 5, "Electric Flux and Gauss's Law": 5 },
  total: 17,
};
export default plan;
