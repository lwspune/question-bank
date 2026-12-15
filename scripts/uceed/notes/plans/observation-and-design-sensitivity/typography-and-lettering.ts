import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Observation and Design Sensitivity, Typography and Lettering (36 q, 2015-2026), four
 * /notes pages: matching a font; counting fonts and type units; flipping and transforming letters;
 * letters in compositions and tools. "Identifying fonts" splits by id (the count-the-fonts rows and
 * the counter question go to page 2), and so does "Letters in a composition" (the flip and stamp
 * rows go to page 3). Every key read against its stem and figure 2026-12-16: all agree.
 */
const plan: ReshapePlan = {
  subject: "Observation and Design Sensitivity",
  chapter: "Typography and Lettering",
  order: [
    "Matching a Font",
    "Counting Fonts and Type Units",
    "Flipping and Transforming Letters",
    "Letters in Compositions and Tools",
  ],
  bySubtopic: {
    "Matching a Font": ["Identifying fonts"],
    "Counting Fonts and Type Units": ["Ratio and proportion"],
    "Flipping and Transforming Letters": ["Letter codes", "Letter analogies", "Transforming letters", "Transforming a pattern"],
    "Letters in Compositions and Tools": ["Letters in a composition", "Lettering tools"],
  },
  byPrefix: {
    "Counting Fonts and Type Units": ["b7f68457", "2dcedb4e", "cc87b80b", "3546e911", "d90a7f6b", "dd0fdf8c", "7f15ca21"],
    "Flipping and Transforming Letters": ["85b656ac", "53c5d7eb", "e525967b"],
  },
  expected: {
    "Matching a Font": 13,
    "Counting Fonts and Type Units": 8,
    "Flipping and Transforming Letters": 7,
    "Letters in Compositions and Tools": 8,
  },
  total: 36,
};
export default plan;
