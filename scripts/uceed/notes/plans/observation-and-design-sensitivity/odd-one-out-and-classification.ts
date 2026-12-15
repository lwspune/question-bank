import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Observation and Design Sensitivity, Odd One Out and Classification (11 q, 2015-2026),
 * one /notes page. Every key read against its stem and figure 2026-12-16: all agree.
 */
const plan: ReshapePlan = {
  subject: "Observation and Design Sensitivity",
  chapter: "Odd One Out and Classification",
  order: ["Odd One Out and Classification"],
  bySubtopic: {
    "Odd One Out and Classification": ["Odd one out", "Music notation", "Counting objects"],
  },
  expected: { "Odd One Out and Classification": 11 },
  total: 11,
};
export default plan;
