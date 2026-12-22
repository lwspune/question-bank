import type { ChapterNote } from "@/app/notes/_types";

export const RRU_SERIES_CHAPTER: ChapterNote = {
  chapterName: "Series",
  title: "Series: RRB NTPC Undergraduate Reasoning",
  intro:
    "Series has 209 questions in the RRB NTPC Undergraduate bank, from all 32 shifts of May and June 2026: 155 EASY and 54 MODERATE, with five to eight in every shift. " +
    "Close to a quarter ask you to count letters or digits that have given neighbours in a printed row, almost half are letter clusters with or without a number attached, and the rest are number series. " +
    "With about 54 seconds a question and a third of a mark lost for each wrong answer, a fixed order of checks pays: letters become positions, numbers get a row of gaps, then a second row, then a division, then squares and cubes, then the odd and even places taken apart. " +
    "Test the answer on every column, and on the term after a blank, before you mark it.",
  cardBlurb:
    "Counting with neighbours, letter clusters, gaps and second gaps, multipliers, squares and cubes, and letter-number terms.",
  subtopicOrder: [
    "rru-rse-counting",
    "rru-rse-clusters",
    "rru-rse-differences",
    "rru-rse-multiply",
    "rru-rse-alphanumeric",
  ],
};
