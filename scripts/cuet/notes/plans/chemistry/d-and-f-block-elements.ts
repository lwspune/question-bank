import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, The d- and f-Block Elements (20 q, 2023-2026), re-cut for /notes from six
 * subtopics into three pages: the transition elements' configurations and properties, then
 * potassium dichromate and permanganate, then the lanthanoids and actinoids.
 * Every key re-derived 2026-12-15: all 20 agree. 00426d34 (2023, copper iodides): statement A is
 * also true, but no option offers A, B and C, so NTA's "B and C only" is the best choice.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "The d-and f-Block Elements",
  order: ["Transition Elements: Configuration and Properties", "Potassium Dichromate and Potassium Permanganate", "The Lanthanoids and Actinoids"],
  bySubtopic: {
    "Transition Elements: Configuration and Properties": ["Position in the Periodic Table", "Electronic Configurations of the d-Block Elements", "General Properties of the Transition Elements (d-Block)"],
    "Potassium Dichromate and Potassium Permanganate": ["Some Important Compounds of Transition Elements"],
    "The Lanthanoids and Actinoids": ["The Lanthanoids", "The Actinoids"],
  },
  expected: { "Transition Elements: Configuration and Properties": 10, "Potassium Dichromate and Potassium Permanganate": 6, "The Lanthanoids and Actinoids": 4 },
  total: 20,
};
export default plan;
