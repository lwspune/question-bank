import type { ChapterNote } from "@/app/notes/_types";

export const BITR_FI_CHAPTER: ChapterNote = {
  chapterName: "Figure Reasoning",
  title: "Figure Reasoning: BITSAT Reasoning",
  intro:
    "Figure Reasoning has 34 past-year questions in BITSAT, with 12 EASY, 18 MODERATE and 4 HARD. " +
    "Counting and completing figures, dice and cubes, hidden figures, series, analogy, mirror images and paper folding all appear. " +
    "None of them needs a formula: each needs one fixed habit, such as counting in order or following one shape at a time. " +
    "Work by removing options, since one wrong detail is enough to reject a choice.",
  cardBlurb:
    "Counting and completing figures, dice and cubes, hidden figures, series, analogy, mirror images and paper folding.",
  subtopicOrder: [
    "bitr-fi-counting",
    "bitr-fi-dice",
    "bitr-fi-embedded",
    "bitr-fi-analogy",
    "bitr-fi-series",
    "bitr-fi-mirror",
  ],
};
