/**
 * Reshape plan: AISSEE Class 9 "Reading Comprehension" (28 q, six passages: 2020, 2021, 2022, 2024, 2025, 2026).
 * Every key re-solved and agreed; f09ff929 carries a notice (two options arguable) and is not featured.
 * Three pages: stated facts and reasons, words in a passage, then statements, inference and the poem.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  facts: "Facts and Reasons",
  words: "Words in a Passage",
  ideas: "Statements, Inference and Poems",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "English",
  chapter: "Reading Comprehension",
  order: [T.facts, T.words, T.ideas],
  byPrefix: {
    [T.facts]: ["300aaee9", "59246ad8", "95035f32", "cf30b188", "d7cf68ba", "c8b8495c", "87612530", "78642a04", "ce3335b9", "e9831352", "6ba22731", "d44031eb", "4f340707", "e8f31184"],
    [T.words]: ["efd9a9ae", "7c4b686e", "8c75bab7", "60cb6503", "c476fa27"],
    [T.ideas]: ["b4fbf806", "923392cd", "833421b4", "f09ff929", "cf9801fc", "496d9e35", "c2ab3f52", "7ab31b17", "fe4aff82"],
  },
  expected: { [T.facts]: 14, [T.words]: 5, [T.ideas]: 9 },
  total: 28,
};

export default plan;
