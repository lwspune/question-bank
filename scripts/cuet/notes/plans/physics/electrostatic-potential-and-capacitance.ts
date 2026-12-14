import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Electrostatic Potential and Capacitance (13 q, 2023-2026), re-cut for /notes:
 * potential, potential energy and conductors on one page; capacitors, dielectrics and stored
 * energy on the other. The bank's mixed "conductors and dielectrics" subtopic is split by row.
 * Every key re-derived 2026-12-15: 12 agree; c1f9a8f7 (2023 Q6) works out to 2V against NTA's
 * 4V. It already carries a notice and is grace in mocks; the key is kept and it is never featured.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Electrostatic Potential and Capacitance",
  order: ["Electrostatic Potential, Potential Energy and Conductors", "Capacitors, Dielectrics and Stored Energy"],
  bySubtopic: {
    "Electrostatic Potential, Potential Energy and Conductors": ["Electrostatic Potential due to Charges and Dipoles", "Potential Energy of a System of Charges"],
    "Capacitors, Dielectrics and Stored Energy": ["Capacitors, Capacitance and their Combinations", "Energy Stored in a Capacitor"],
  },
  byPrefix: {
    "Electrostatic Potential, Potential Energy and Conductors": ["15aaf443", "88f450ed"],
    "Capacitors, Dielectrics and Stored Energy": ["aa5010ef", "ada1fae5"],
  },
  expected: { "Electrostatic Potential, Potential Energy and Conductors": 6, "Capacitors, Dielectrics and Stored Energy": 7 },
  total: 13,
};
export default plan;
