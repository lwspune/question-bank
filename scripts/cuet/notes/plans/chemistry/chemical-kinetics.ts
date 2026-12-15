import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Chemical Kinetics (17 q, 2023-2026), re-cut for /notes from four subtopics into
 * two pages: rate laws, order and mechanism, then the integrated rate equations, half-life,
 * temperature and catalysts. Every key re-derived 2026-12-15: all 17 agree.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Chemical Kinetics",
  order: ["Rate Laws, Order and Molecularity", "Integrated Rate Equations, Half-life and Temperature"],
  bySubtopic: {
    "Rate Laws, Order and Molecularity": ["Rate of a Chemical Reaction", "Factors Influencing Rate of a Reaction"],
    "Integrated Rate Equations, Half-life and Temperature": ["Integrated Rate Equations", "Temperature Dependence of the Rate of a Reaction"],
  },
  expected: { "Rate Laws, Order and Molecularity": 9, "Integrated Rate Equations, Half-life and Temperature": 8 },
  total: 17,
};
export default plan;
