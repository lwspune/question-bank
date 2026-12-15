import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Coordination Compounds (16 q, 2023-2026), re-cut for /notes from six subtopics
 * into two pages: Werner's theory, the terms, naming, isomerism and uses, then bonding.
 * Every key re-derived 2026-12-15: all 16 agree. 3171e7eb (2024, which complex is repelled by a
 * field) has two right answers, Na2[CdCl4] and K4[Fe(CN)6]; NTA's final key accepts both and it is
 * grace in mocks, so it is never featured.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Coordination Compounds",
  order: ["Werner's Theory, Naming and Isomerism", "Bonding, Magnetism and Colour"],
  bySubtopic: {
    "Werner's Theory, Naming and Isomerism": ["Werner’s Theory of Coordination Compounds", "Definitions of Some Important Terms Pertaining to Coordination Compounds", "Nomenclature of Coordination Compounds", "Isomerism in Coordination Compounds", "Importance and Applications of Coordination Compounds"],
    "Bonding, Magnetism and Colour": ["Bonding in Coordination Compounds"],
  },
  expected: { "Werner's Theory, Naming and Isomerism": 9, "Bonding, Magnetism and Colour": 7 },
  total: 16,
};
export default plan;
