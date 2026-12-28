import type { ChapterNote } from "@/app/notes/_types";

export const KEM_ST_CHAPTER: ChapterNote = {
  chapterName: "Statistics",
  title: "Statistics: KEAM Engineering Maths",
  intro:
    "Statistics has 27 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 25 EASY, 2 MODERATE and none HARD. " +
    "This is a chapter for full marks, because the same few questions return with new numbers. You need the mean, the mean deviation, the variance and the effect of a change of scale. " +
    "Find the mean first in every question. If it is a whole number the deviations are quick, and if it is not, use the formula with the squares. " +
    "Read the last word of the question: variance and standard deviation differ by a square root, and both are often printed. " +
    "Check that your deviations add to zero before you square them.",
  cardBlurb:
    "Mean, combined mean, mean deviation about the mean and the median, variance, standard deviation, sums of squares and change of scale.",
  subtopicOrder: [
    "kem-st-mean",
    "kem-st-variance",
  ],
};
