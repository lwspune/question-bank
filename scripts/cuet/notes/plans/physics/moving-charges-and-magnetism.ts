import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Moving Charges and Magnetism (18 q, 2023-2026), re-cut for /notes from six thin
 * subtopics into three pages: the force on charges and wires, the field that currents make,
 * and current loops with the galvanometer. Every key re-derived 2026-12-15: all 18 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Moving Charges and Magnetism",
  order: [
    "Magnetic Force on Moving Charges and Currents",
    "Magnetic Field of Currents: Biot-Savart and Ampere's Laws",
    "Current Loops, Magnetic Moment and the Galvanometer",
  ],
  bySubtopic: {
    "Magnetic Force on Moving Charges and Currents": ["Magnetic Force and Motion in a Magnetic Field", "Force Between Parallel Currents"],
    "Magnetic Field of Currents: Biot-Savart and Ampere's Laws": ["Biot-Savart Law and Field of a Circular Loop", "Ampere's Circuital Law and the Solenoid"],
    "Current Loops, Magnetic Moment and the Galvanometer": ["Torque on a Current Loop and Magnetic Dipole", "The Moving Coil Galvanometer"],
  },
  expected: {
    "Magnetic Force on Moving Charges and Currents": 7,
    "Magnetic Field of Currents: Biot-Savart and Ampere's Laws": 5,
    "Current Loops, Magnetic Moment and the Galvanometer": 6,
  },
  total: 18,
};
export default plan;
