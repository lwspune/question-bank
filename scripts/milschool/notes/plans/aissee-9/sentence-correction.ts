/**
 * Reshape plan: AISSEE Class 9 "Sentence Correction" (18 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed;
 * a7e34f4b ('than that of yours') is arguable and not featured. No row carries a notice.
 * Two pages: choosing the right word for a blank, then spotting an error and improving a sentence.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  words: "Choosing the Right Word",
  errors: "Errors and Improvement",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "English",
  chapter: "Sentence Correction",
  order: [T.words, T.errors],
  byPrefix: {
    [T.words]: ["4a9b9700", "73749b4a", "c491899e", "3c67347d", "9856b824", "7c411003", "bcf54d6c", "a22773ca", "f015ddd9", "4aea7e4e"],
    [T.errors]: ["d446ace1", "69bd185d", "8fa42960", "c85dead2", "a7e34f4b", "a19e712f", "a9b551fe", "af43736d"],
  },
  expected: { [T.words]: 10, [T.errors]: 8 },
  total: 18,
};

export default plan;
