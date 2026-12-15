import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Solutions (19 q, 2023-2026), re-cut for /notes from seven subtopics into two
 * pages: what a solution is and how much of each part it holds (types, concentration, solubility,
 * Raoult's law, deviations), then the colligative properties and the van't Hoff factor.
 * Every key re-derived 2026-12-15: all 19 agree. d46024df (2023, osmotic pressure of 20 g/L NaCl)
 * is keyed for NaCl taken as undissociated, as NTA prints it; its solution says so.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Solutions",
  order: ["Concentration, Solubility and Raoult's Law", "Colligative Properties and the van't Hoff Factor"],
  bySubtopic: {
    "Concentration, Solubility and Raoult's Law": ["Types of Solutions", "Expressing Concentration of Solutions", "Solubility", "Vapour Pressure of Liquid Solutions", "Ideal and Non-ideal Solutions"],
    "Colligative Properties and the van't Hoff Factor": ["Colligative Properties and Determination of Molar Mass", "Abnormal Molar Masses"],
  },
  expected: { "Concentration, Solubility and Raoult's Law": 10, "Colligative Properties and the van't Hoff Factor": 9 },
  total: 19,
};
export default plan;
