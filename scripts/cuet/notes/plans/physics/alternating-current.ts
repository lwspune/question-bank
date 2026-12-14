import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Alternating Current (9 q, 2023-2026): four thin subtopics become one page.
 * Every key re-derived 2026-12-15: all 9 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Alternating Current",
  order: ["AC Circuits: Reactance, LCR Resonance and Power"],
  bySubtopic: {
    "AC Circuits: Reactance, LCR Resonance and Power": [
      "AC Voltage Applied to a Resistor",
      "AC Voltage Applied to an Inductor and a Capacitor",
      "Series LCR Circuit and Resonance",
      "Power in AC Circuits and the Power Factor",
    ],
  },
  expected: { "AC Circuits: Reactance, LCR Resonance and Power": 9 },
  total: 9,
};
export default plan;
