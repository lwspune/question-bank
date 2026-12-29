import type { ChapterNote } from "@/app/notes/_types";

export const KCM_ST_CHAPTER: ChapterNote = {
  chapterName: "Statistics",
  title: "Statistics: KCET Maths",
  intro:
    "Statistics has 5 past-year questions in KCET Maths, one from each year from 2022 to 2026: 4 EASY and 1 MODERATE. " +
    "Four of them are about standard deviation, and one formula answers most of these: variance is the mean of the squares minus the square of the mean. " +
    "The sum of squares of 100 items was asked in 2023 and again in 2026 with other numbers. " +
    "So learn to move that formula in both directions. " +
    "The mean deviation needs only a short table and care with the signs.",
  cardBlurb:
    "Variance and standard deviation, the sum of squares, what happens when data is shifted or scaled, and mean deviation.",
  subtopicOrder: [
    "kcm-st-spread",
  ],
};
