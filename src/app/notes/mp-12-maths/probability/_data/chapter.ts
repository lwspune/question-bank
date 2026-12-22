import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: MP Board Class 12 Maths",
  intro:
    "Probability has 16 questions in this bank, all from the MP Board Class 12 papers of 2023 to 2026, four a year. " +
    "Half are one-mark objective parts: three MCQs, one true or false and four one-line answers. " +
    "The other half are the 3-mark Q19 and its OR, which came from this chapter in every one of the four papers. " +
    "Conditional probability leads with 8, independent events have 4, and the multiplication theorem and Bayes' theorem have 2 each. " +
    "Bayes' theorem was the main Q19 in 2024 and 2025, two bags and a red ball both times, and the multiplication theorem was the OR in 2023 and 2024, both times a solved example of the NCERT book. " +
    "A 3-mark answer wins its marks by naming the events, writing the formula, substituting and simplifying. " +
    "The one-mark parts reward the exact rule, such as P(A|B) being not defined when P(B) = 0.",
  cardBlurb:
    "P(A|B) from given numbers and by counting, its properties, the multiplication rule for draws without replacement, testing two events for independence, and Bayes' theorem for two bags.",
  subtopicOrder: [
    "mpm-pr-conditional",
    "mpm-pr-multiplication",
    "mpm-pr-independent",
    "mpm-pr-bayes",
  ],
};
