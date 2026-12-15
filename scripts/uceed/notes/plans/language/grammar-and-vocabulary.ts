import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Language, Grammar and Vocabulary (13 q, 2015-2022), two /notes pages: words, idioms and
 * confusables; spelling, blanks and figures of speech. Every key read against its stem
 * 2026-12-16: all agree.
 */
const plan: ReshapePlan = {
  subject: "Language",
  chapter: "Grammar and Vocabulary",
  order: ["Words, Idioms and Confusables", "Spelling, Blanks and Figures of Speech"],
  bySubtopic: {
    "Words, Idioms and Confusables": ["Idioms", "Confusable words", "Synonyms"],
    "Spelling, Blanks and Figures of Speech": [
      "Spotting spelling errors",
      "Fill in the blanks",
      "Figures of speech",
      "Sentence completion",
      "Spelling",
      "Text and image",
    ],
  },
  expected: { "Words, Idioms and Confusables": 6, "Spelling, Blanks and Figures of Speech": 7 },
  total: 13,
};
export default plan;
