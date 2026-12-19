import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Bihar Board Class 12 Maths",
  intro:
    "Probability has 28 questions in this bank from the Bihar Board papers of 2023 to 2026: 6, 8, 7 and 7 a year. " +
    "Sixteen are one-mark MCQs, 8 are 2-mark answers and 4 are 5-mark answers. " +
    "Conditional probability leads with 15, half of them basic counting, odds and the addition theorem, the other half P(A/B) = P(A ∩ B)/P(B). " +
    "Independent events add 6, the binomial distribution 4 (coins, and doublets with two dice), the mean of a random variable 2 and the multiplication theorem 1. " +
    "Bayes' theorem has not been asked in these four years. " +
    "The 5-mark answers come from the binomial distribution, independent events and the mean of a random variable.",
  cardBlurb:
    "Odds and the addition theorem, P(A/B), the multiplication theorem, independent events, distributions and their mean, and exactly or at least r successes in n trials.",
  subtopicOrder: [
    "bhm-pr-conditional",
    "bhm-pr-multiplication",
    "bhm-pr-independent",
    "bhm-pr-random",
    "bhm-pr-binomial",
  ],
};
