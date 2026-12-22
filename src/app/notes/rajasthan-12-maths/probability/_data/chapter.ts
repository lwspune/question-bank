import type { ChapterNote } from "@/app/notes/_types";

export const RJ_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Rajasthan Board Class 12 Maths",
  intro:
    "Probability has 20 questions in this bank, all from the Rajasthan Board Class 12 papers of 2020, 2023, 2025 and 2026. " +
    "Fourteen are one-mark parts of Section A: MCQs, a fill in the blank and very short answers. " +
    "The other six are written answers, and Q17 with its OR came from this chapter in both 2025 and 2026. " +
    "Independent events lead with 8, conditional probability has 7, Bayes' theorem and the binomial distribution have 2 each, and the multiplication rule has 1. " +
    "Many rows are NCERT's own examples and exercises, so the book's solved questions are the best practice. " +
    "The binomial rows (2023 and 2025) come from a topic the present NCERT book no longer teaches, so give them less time. " +
    "A written answer earns its marks by naming each event, writing the rule, putting in the numbers and simplifying the fraction.",
  cardBlurb:
    "Conditional probability from given values and by counting, the multiplication rule for draws without replacement, independence and the at least one rule, Bayes' theorem, and binomial coin tosses.",
  subtopicOrder: [
    "rjm-pr-conditional",
    "rjm-pr-multiplication",
    "rjm-pr-independent",
    "rjm-pr-bayes",
    "rjm-pr-binomial",
  ],
};
