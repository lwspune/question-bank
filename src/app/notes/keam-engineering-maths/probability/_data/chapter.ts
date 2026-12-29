import type { ChapterNote } from "@/app/notes/_types";

export const KEM_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: KEAM Engineering Maths",
  intro:
    "Probability has 39 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 32 EASY, 7 MODERATE and none HARD. " +
    "There are two kinds. In one you count outcomes for dice, coins, balls or letters. In the other you are given a few probabilities and must find one more. " +
    "For the second kind, find the probability of the intersection first. Almost every formula in this chapter starts from it. " +
    "Read the small words with care: independent, mutually exclusive, given that, with replacement and at most each change the calculation. " +
    "At the end check that your answer lies between 0 and 1.",
  cardBlurb:
    "Counting outcomes with dice, coins and combinations, the addition rule, conditional probability, drawing without replacement and independent events.",
  subtopicOrder: [
    "kem-pr-counting",
    "kem-pr-events",
    "kem-pr-conditional",
  ],
};
