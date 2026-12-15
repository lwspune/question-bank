import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Three Dimensional Geometry (13 q, 2023-2026), one /notes page: direction
 * cosines and ratios, the equation of a line, angles, and distances. Every key re-derived
 * 2026-12-16: 12 agree. 2023 Q50 (room height between parallel planes) is 3√3, which no option
 * prints; it already carries a notice and grace, and is never featured.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Three Dimensional Geometry",
  order: ["Lines and Planes in Space"],
  bySubtopic: {
    "Lines and Planes in Space": [
      "Direction Cosines and Direction Ratios",
      "Equation of a Line in Space",
      "Angle Between Two Lines",
      "Shortest Distance Between Two Lines",
      "Plane",
    ],
  },
  expected: { "Lines and Planes in Space": 13 },
  total: 13,
};
export default plan;
