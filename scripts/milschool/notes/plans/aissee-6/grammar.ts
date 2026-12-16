/**
 * Reshape plan: AISSEE Class 6 "Grammar" (47 q, 2020, 2022, 2024, 2026). Every key re-solved and agreed;
 * c9d85239 ("that" also fits) and 6a63bf69 ("over" also fits) are not featured.
 * Five pages: nouns and pronouns, tenses, articles and describing words, prepositions and conjunctions,
 * question tags and sentence types.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  nouns: "Nouns and Pronouns",
  tenses: "Tenses and Verb Forms",
  articles: "Articles and Describing Words",
  prepositions: "Prepositions and Conjunctions",
  tags: "Question Tags and Sentence Types",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "English",
  chapter: "Grammar",
  order: [T.nouns, T.tenses, T.articles, T.prepositions, T.tags],
  byPrefix: {
    [T.nouns]: ["467353e0", "5140b426", "b19e3fd5", "a8d4dbc7", "c9d85239"],
    [T.tenses]: ["892f731b", "bfc9dff0", "86893575", "d82b217a", "8a3f6a09", "a06b4ce1", "a2eeb9fc", "ce9b30b4", "76dad944", "b417d19b", "6cfb74c3", "096b36bf"],
    [T.articles]: ["79c3bd73", "a39da196", "4d6a3334", "56afb860", "e9baa9c2", "a3f73403", "49b63cbb", "960a48d3", "69f87a99", "66ff1fd3", "39dc5b77", "c1cc4fb9", "d2a6f050"],
    [T.prepositions]: ["9a18a0c4", "b9c26195", "fdb4c08a", "99b98d5f", "6a63bf69", "f52313f9", "7f827bf1", "8fc64dce", "99c7cb7b", "ae1c0c08", "c944e97f"],
    [T.tags]: ["edddc71e", "821b740c", "4a51f594", "84970bbc", "ce2fa526", "8bb77785"],
  },
  expected: { [T.nouns]: 5, [T.tenses]: 12, [T.articles]: 13, [T.prepositions]: 11, [T.tags]: 6 },
  total: 47,
};

export default plan;
