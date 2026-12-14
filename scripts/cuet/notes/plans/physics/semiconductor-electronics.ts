import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Semiconductor Electronics (14 q, 2023-2026), re-cut for /notes from seven thin
 * subtopics into two pages: semiconductor materials, then the p-n junction and devices.
 * Every key re-derived 2026-12-15: all 14 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Semiconductor Electronics: Materials, Devices and Simple Circuits",
  order: ["Energy Bands, Intrinsic and Extrinsic Semiconductors", "The p-n Junction, Diodes, Rectifiers and Other Devices"],
  bySubtopic: {
    "Energy Bands, Intrinsic and Extrinsic Semiconductors": ["Classification of Metals, Conductors and Semiconductors", "Intrinsic and Extrinsic Semiconductors"],
    "The p-n Junction, Diodes, Rectifiers and Other Devices": [
      "p-n Junction and the Semiconductor Diode",
      "Application of Junction Diode as a Rectifier",
      "Special Purpose p-n Junction Diodes",
      "Junction Transistor",
      "Digital Electronics and Logic Gates",
    ],
  },
  expected: { "Energy Bands, Intrinsic and Extrinsic Semiconductors": 5, "The p-n Junction, Diodes, Rectifiers and Other Devices": 9 },
  total: 14,
};
export default plan;
