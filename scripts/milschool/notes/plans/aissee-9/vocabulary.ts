/**
 * Reshape plan: AISSEE Class 9 "Vocabulary" (26 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed;
 * e1a494fa carries a notice (NTA accepted two options) and is not featured. 5881590f carries the 2024
 * reading passage as context though its question does not use it; not featured.
 * Three pages: synonyms, antonyms and analogies; idioms and phrases; spelling and alphabetical order.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Synonyms, Antonyms and Analogies",
  idioms: "Idioms and Phrases",
  spelling: "Spelling and Alphabetical Order",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "English",
  chapter: "Vocabulary",
  order: [T.words, T.idioms, T.spelling],
  byPrefix: {
    [T.words]: ["cc2187ca", "d47d6957", "38be0c0e", "475ee7b7", "a6b788ec", "502daaa4", "5881590f", "44d71913", "e1a494fa", "3a841362", "ce15e65b"],
    [T.idioms]: ["b383af3d", "717680ea", "635cf30d", "b5bcf86d", "bff5df42", "590f7bce", "b31dacbe", "f846fc52"],
    [T.spelling]: ["90014540", "cc473fba", "afb8c17a", "58375c33", "6f41b438", "82af75ca", "fa531d0e"],
  },
  expected: { [T.words]: 11, [T.idioms]: 8, [T.spelling]: 7 },
  total: 26,
};

export default plan;
