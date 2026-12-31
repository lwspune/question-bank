import type { ChapterNote } from "@/app/notes/_types";

export const BITM_LC_CHAPTER: ChapterNote = {
  chapterName: "Limits and Continuity",
  title: "Limits and Continuity: BITSAT Maths",
  intro:
    "Limits and Continuity has 10 past-year questions in BITSAT Maths: 5 EASY, 4 MODERATE and 1 HARD. " +
    "Most ask you to evaluate a limit that first looks like zero over zero. " +
    "The others check whether a function defined in pieces is continuous at the joining point. " +
    "Put the value in first, and choose a method only after you see the form. " +
    "For a modulus, work out the left side and the right side separately.",
  cardBlurb:
    "Algebraic and trigonometric limits, series expansions, and continuity of functions given in pieces.",
  subtopicOrder: [
    "bitm-lc-limits",
    "bitm-lc-continuity",
  ],
};
