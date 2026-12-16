/**
 * Reshape plan: AISSEE Class 6 "Vocabulary" (26 q, 2020, 2022, 2024, 2026). Every key re-solved and agreed.
 * Three pages: same and opposite meanings, one-word substitutes and idioms, spelling and homophones.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  opposites: "Synonyms and Antonyms",
  phrases: "One-Word Substitutes and Idioms",
  spelling: "Spelling and Homophones",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "English",
  chapter: "Vocabulary",
  order: [T.opposites, T.phrases, T.spelling],
  byPrefix: {
    [T.opposites]: ["53bf4359", "57f68d74", "a5030d29", "c709dfe8", "ab5fcfc4", "d20fd691", "751bedbb", "90469018", "d6938b83", "e69521cc", "edb90bd9", "85583c39"],
    [T.phrases]: ["bcf69ce5", "e99eeb75", "4a1ea55f", "8f14508a", "8d20a686", "42f269f7", "65ceff5f", "b3a59842"],
    [T.spelling]: ["f61ea2d1", "73c970bb", "8adba15b", "645d8f0a", "b6909f64", "f7d3807a"],
  },
  expected: { [T.opposites]: 12, [T.phrases]: 8, [T.spelling]: 6 },
  total: 26,
};

export default plan;
