import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Observation and Design Sensitivity, Visual Detail (57 q), four /notes pages: spotting
 * differences and types; parts and wholes; mirrors, shadows and turns; motion and natural form.
 * "Comparing details" held both spot-the-difference and mirror/overlap questions, so those move by
 * id. Every key read against its stem and solution 2026-12-16: all agree with IIT Bombay's key.
 */
const plan: ReshapePlan = {
  subject: "Observation and Design Sensitivity",
  chapter: "Visual Detail",
  order: [
    "Spotting Differences and Types",
    "Parts and Wholes",
    "Mirrors, Shadows and Turns",
    "Motion and Natural Form",
  ],
  bySubtopic: {
    "Spotting Differences and Types": ["Comparing details"],
    "Parts and Wholes": ["Matching a part to the whole", "Matching pairs"],
    "Mirrors, Shadows and Turns": [
      "Light and shadow",
      "Perspective",
      "Rotational symmetry",
      "Calendar and hole position",
      "Tracing paths",
    ],
    "Motion and Natural Form": ["Sequencing frames", "Body posture", "Lip sync and mouth shapes", "Natural forms"],
  },
  byPrefix: {
    "Mirrors, Shadows and Turns": [
      "1eeede52",
      "6bd9068f",
      "5bceb7d2",
      "66c3b0e4",
      "5d37cc28",
      "48e4181a",
      "77f07ea3",
      "9acacc2e",
      "ed21d846",
      "78ccd379",
      "17e0cb32",
      "a3fcd65a",
      "a9e3085f",
    ],
  },
  expected: {
    "Spotting Differences and Types": 16,
    "Parts and Wholes": 16,
    "Mirrors, Shadows and Turns": 18,
    "Motion and Natural Form": 7,
  },
  total: 57,
};
export default plan;
