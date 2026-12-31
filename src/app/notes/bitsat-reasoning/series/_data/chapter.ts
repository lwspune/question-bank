import type { ChapterNote } from "@/app/notes/_types";

export const BITR_SE_CHAPTER: ChapterNote = {
  chapterName: "Series",
  title: "Series: BITSAT Reasoning",
  intro:
    "Series has 11 past-year questions in BITSAT, with 9 EASY and 2 MODERATE. " +
    "They come as letter clusters or as numbers with one term missing. " +
    "In a letter series each position follows its own step, so read the first letters together, then the second, and so on. " +
    "In a number series write the gaps between terms, and if the gaps are not steady, write the gaps of the gaps or look for multiplication.",
  cardBlurb:
    "Letter cluster series and number series with one term missing.",
  subtopicOrder: [
    "bitr-se-letters",
    "bitr-se-numbers",
  ],
};
