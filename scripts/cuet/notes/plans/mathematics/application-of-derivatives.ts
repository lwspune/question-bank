import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Application of Derivatives (21 q, 2023-2026), re-cut for /notes into three
 * pages: rates of change with tangents and normals; increasing and decreasing functions; and
 * maxima, minima and greatest and least values. Every key re-derived 2026-12-16: all 21 agree.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Application of Derivatives",
  order: [
    "Rates of Change, Tangents and Normals",
    "Where a Function Increases or Decreases",
    "Maxima, Minima and Greatest and Least Values",
  ],
  bySubtopic: {
    "Rates of Change, Tangents and Normals": ["Rate of Change of Quantities", "Tangents and Normals"],
    "Where a Function Increases or Decreases": ["Increasing and Decreasing Functions"],
    "Maxima, Minima and Greatest and Least Values": ["Maxima and Minima", "Absolute Maximum and Minimum on a Closed Interval"],
  },
  expected: {
    "Rates of Change, Tangents and Normals": 6,
    "Where a Function Increases or Decreases": 6,
    "Maxima, Minima and Greatest and Least Values": 9,
  },
  total: 21,
};
export default plan;
