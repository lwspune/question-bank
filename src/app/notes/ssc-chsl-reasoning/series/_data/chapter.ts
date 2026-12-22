import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_SERIES_CHAPTER: ChapterNote = {
  chapterName: "Series",
  title: "Series: SSC CHSL Reasoning",
  intro:
    "Series has 119 questions in the SSC CHSL Tier I bank, 37 from the 2024 shifts and 82 from the 2025 shifts, and 78 of them are EASY. " +
    "Thirty-nine are letter series, sixty-four are number series and sixteen mix letters with a number. " +
    "CHSL gives 60 minutes for 100 questions, so a series question deserves about half a minute. That is enough only if you run the same checks in the same order every time: turn letters into place numbers, write the gaps, divide when the terms grow fast, look for squares, cubes and primes, and split the odd and even places when the terms jump about. Before you mark an option, test it against the term that follows the gap.",
  cardBlurb:
    "Letter places and clusters, blank letter rows, gaps, multipliers, squares, cubes and primes, and terms that mix letters with numbers.",
  subtopicOrder: [
    "chsl-rse-letters",
    "chsl-rse-blanks",
    "chsl-rse-differences",
    "chsl-rse-multiply",
    "chsl-rse-powers",
    "chsl-rse-alphanumeric",
  ],
};
