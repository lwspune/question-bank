import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Electrochemistry (18 q, 2023-2026), re-cut for /notes from seven subtopics into
 * three pages: galvanic cells with the Nernst equation and Gibbs energy, then conductance and
 * electrolysis, then batteries and fuel cells. Corrosion has no question.
 * Every key re-derived 2026-12-15: all 18 agree.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Electrochemistry",
  order: ["Galvanic Cells, the Nernst Equation and Gibbs Energy", "Conductance, Electrolysis and Faraday's Laws", "Batteries and Fuel Cells"],
  bySubtopic: {
    "Galvanic Cells, the Nernst Equation and Gibbs Energy": ["Galvanic Cells", "Nernst Equation"],
    "Conductance, Electrolysis and Faraday's Laws": ["Conductance of Electrolytic Solutions", "Electrolytic Cells and Electrolysis"],
    "Batteries and Fuel Cells": ["Batteries", "Fuel Cells"],
  },
  expected: { "Galvanic Cells, the Nernst Equation and Gibbs Energy": 7, "Conductance, Electrolysis and Faraday's Laws": 5, "Batteries and Fuel Cells": 6 },
  total: 18,
};
export default plan;
