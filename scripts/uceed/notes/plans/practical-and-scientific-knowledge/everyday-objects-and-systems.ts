import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Practical and Scientific Knowledge, Everyday Objects and Systems (34 q), three /notes
 * pages: stability, grip and ergonomics; product usability and form; household science and
 * systems. "Product usability" held stability and grip questions too, so those move by id. Every
 * key read against its stem and solution 2026-12-16: all agree with IIT Bombay's key.
 */
const plan: ReshapePlan = {
  subject: "Practical and Scientific Knowledge",
  chapter: "Everyday Objects and Systems",
  order: ["Stability, Grip and Ergonomics", "Product Usability and Form", "Household Science and Systems"],
  bySubtopic: {
    "Stability, Grip and Ergonomics": ["Ergonomics"],
    "Product Usability and Form": ["Product usability", "Volume and capacity"],
    "Household Science and Systems": [
      "Household systems",
      "Sound and acoustics",
      "Sound and vibration",
      "Irrigation systems",
      "Motion and animation",
      "Tracing paths",
      "Comparing details",
    ],
  },
  byPrefix: {
    "Stability, Grip and Ergonomics": ["6c978fac", "2e08248b", "8e418f40", "e7727d25", "9fa870c5", "c2d67ac9", "da80b4ac"],
  },
  expected: {
    "Stability, Grip and Ergonomics": 8,
    "Product Usability and Form": 13,
    "Household Science and Systems": 13,
  },
  total: 34,
};
export default plan;
