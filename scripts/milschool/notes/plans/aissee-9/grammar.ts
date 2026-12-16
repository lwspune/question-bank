/**
 * Reshape plan: AISSEE Class 9 "Grammar" (71 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved.
 * Not featured: 5c1570fc, 669bbbc8, 4489ee91, a63bd86d (two options fit, notice on the row) and
 * b95dd162 ('I am thinking you are right' is the key, but 'think' meaning believe is not used in -ing).
 * Six pages: parts of speech and sentences, articles and comparison, prepositions and conjunctions,
 * tenses and modals, agreement and question tags, voice and narration.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  parts: "Parts of Speech and Sentences",
  articles: "Articles and Comparison",
  joining: "Prepositions and Conjunctions",
  tenses: "Tenses and Modals",
  agreement: "Agreement and Question Tags",
  voice: "Voice and Narration",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "English",
  chapter: "Grammar",
  order: [T.parts, T.articles, T.joining, T.tenses, T.agreement, T.voice],
  byPrefix: {
    [T.parts]: ["c47fb7c4", "bc1217b6", "1334fe42", "6799c40a", "445d956b", "64cf8cd8", "6b592c51", "91cab555", "64145744", "d3544e00", "6835bfff", "7d310da5", "daf60daa"],
    [T.articles]: ["56c1b630", "b05706aa", "b5f40ed5", "5c1570fc", "8e2e9a0f", "d43bec95", "bd25832b"],
    [T.joining]: ["91c34393", "869fdb2c", "5a86cbcb", "3582075a", "c8e674f6", "f0ccb142", "737392cf", "7f411205", "5f031989", "9f6ba418", "414df934", "5003e949", "e49df16b"],
    [T.tenses]: ["4e405f12", "bbcdad72", "a37d5839", "f429a8c9", "b95dd162", "e1864290", "53c2da2d", "4489ee91", "f6aa2c3f"],
    [T.agreement]: ["5fd7641e", "72721d6f", "54e7ca72", "575b0872", "71097ec4", "87bf542a", "ff45995c", "55c853af", "ff346d37", "e44220d3", "55a7d86c", "62a3dbbf", "9d40d010"],
    [T.voice]: ["70566e3a", "ad734913", "e3bf1f87", "0c21e197", "49419be8", "d62725ee", "f48dad26", "d97852c6", "8b8d2e04", "e07f897d", "6b946a9c", "a63bd86d", "669bbbc8", "4b1d8a27", "92cd3aa9", "d2e1e96d"],
  },
  expected: { [T.parts]: 13, [T.articles]: 7, [T.joining]: 13, [T.tenses]: 9, [T.agreement]: 13, [T.voice]: 16 },
  total: 71,
};

export default plan;
