import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Current Electricity (25 q, 2023-2026), re-cut for /notes. Seven bank subtopics,
 * four of them with one or two rows, become four teaching pages: what a current is and what
 * resistance depends on (Ohm's law and temperature fold in), resistors in circuits with the
 * power they use, cells, and Kirchhoff's rules with the bridges.
 * Every key re-derived 2026-12-15: all 25 agree with NTA's final key.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Current Electricity",
  order: [
    "Current, Drift and Resistivity",
    "Combination of Resistors and Electrical Power",
    "Cells, EMF and Internal Resistance",
    "Kirchhoff's Rules and Wheatstone Bridge",
  ],
  bySubtopic: {
    "Current, Drift and Resistivity": ["Electric Current and Ohm's Law", "Drift of Electrons and Resistivity", "Temperature Dependence of Resistivity"],
    "Combination of Resistors and Electrical Power": ["Combination of Resistors", "Electrical Energy and Power"],
    "Cells, EMF and Internal Resistance": ["Cells, EMF and Internal Resistance"],
    "Kirchhoff's Rules and Wheatstone Bridge": ["Kirchhoff's Rules and Wheatstone Bridge"],
  },
  expected: {
    "Current, Drift and Resistivity": 11,
    "Combination of Resistors and Electrical Power": 4,
    "Cells, EMF and Internal Resistance": 6,
    "Kirchhoff's Rules and Wheatstone Bridge": 4,
  },
  total: 25,
};
export default plan;
