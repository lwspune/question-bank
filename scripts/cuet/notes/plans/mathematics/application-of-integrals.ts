import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Application of Integrals (13 q, 2023-2026), one /notes page: areas under a
 * curve, areas that cross the axis, and areas between a curve and a line. Every key re-derived
 * 2026-12-16: all agree. 2023 Q49 (figure lost its signs) was dropped by NTA and is grace.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Application of Integrals",
  order: ["Areas Under and Between Curves"],
  bySubtopic: {
    "Areas Under and Between Curves": ["Area Under Simple Curves", "Area Bounded by a Curve and a Line"],
  },
  expected: { "Areas Under and Between Curves": 13 },
  total: 13,
};
export default plan;
