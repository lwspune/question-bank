import type { ChapterNote } from "@/app/notes/_types";

export const KCM_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: KCET Maths",
  intro:
    "Probability has 21 past-year questions in KCET Maths, from 2022 to 2026: 12 EASY and 9 MODERATE. " +
    "It is one of the biggest chapters in the paper, with three questions or more in every year. " +
    "Conditional probability and independent events lead, and total probability with Bayes' theorem comes next. " +
    "Write the given facts with symbols before you calculate, because most questions are one formula used forwards or backwards. " +
    "The binomial distribution is a lower priority: in 2024 KEA left three such questions out of the marks as outside the syllabus.",
  cardBlurb:
    "Counting outcomes, the addition rule, conditional probability, independent events, total probability, Bayes' theorem and random variables.",
  subtopicOrder: [
    "kcm-pr-events",
    "kcm-pr-conditional",
    "kcm-pr-bayes",
  ],
};
