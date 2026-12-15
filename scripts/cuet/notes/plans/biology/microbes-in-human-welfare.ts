import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Microbes in Human Welfare (14 q, 2023-2026), re-cut for /notes into two pages:
 * industrial products, sewage treatment and biogas; and biocontrol agents and biofertilisers.
 * Every key re-derived 2026-12-16: all 14 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Microbes in Human Welfare",
  order: ["Industrial Products, Sewage and Biogas", "Biocontrol Agents and Biofertilisers"],
  bySubtopic: {
    "Industrial Products, Sewage and Biogas": [
      "Microbes in Industrial Products",
      "Microbes in Sewage Treatment",
      "Microbes in Production of Biogas",
    ],
    "Biocontrol Agents and Biofertilisers": ["Microbes as Biocontrol Agents", "Microbes as Biofertilisers"],
  },
  expected: {
    "Industrial Products, Sewage and Biogas": 8,
    "Biocontrol Agents and Biofertilisers": 6,
  },
  total: 14,
};
export default plan;
