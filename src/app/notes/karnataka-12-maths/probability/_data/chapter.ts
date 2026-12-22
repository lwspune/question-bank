import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Karnataka II PUC Maths",
  intro:
    "Probability has 20 questions in this bank, all from the Karnataka II PUC board papers of 2024 to 2026: the 2024 and 2025 Exam 1 papers and both 2026 exams, five from each paper. " +
    "Eleven are one-mark Part A items, seven MCQs and four fill in the blanks; the Q20 blank came from this chapter in all four papers. " +
    "Five are 2-mark Part B answers and four are 3-mark Part C answers, and every one of those four was a Bayes' theorem question. " +
    "No 5-mark question has come from this chapter. " +
    "Conditional probability leads with 7, independent events have 5, and the multiplication theorem and Bayes' theorem have 4 each. " +
    "A 2-mark or 3-mark answer wins its marks by naming the events in words, writing the formula, substituting and simplifying to the lowest terms. " +
    "The one-mark items reward the exact rule, such as P(S|F) = 1 and the product rule for independent events.",
  cardBlurb:
    "P(A|B) from given numbers and by counting, its properties, the multiplication theorem for draws with and without replacement, independent events and their complements, and Bayes' theorem.",
  subtopicOrder: [
    "kam-pr-conditional",
    "kam-pr-multiplication",
    "kam-pr-independent",
    "kam-pr-bayes",
  ],
};
