import type { ChapterNote } from "@/app/notes/_types";

export const BITM_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: BITSAT Maths",
  intro:
    "Probability has 9 past-year questions in BITSAT Maths: 5 EASY and 4 MODERATE. " +
    "Many are solved by counting equally likely outcomes of dice, cards or digits. " +
    "The others use a condition, a biased die or the mean and variance of a binomial distribution. " +
    "Write down the sample space or the distribution before you calculate. " +
    "Count ordered results when the dice or the draws are separate.",
  cardBlurb:
    "Counting outcomes with dice, cards and digits, biased dice, conditional probability and the binomial distribution.",
  subtopicOrder: [
    "bitm-pr-outcomes",
    "bitm-pr-cond",
  ],
};
