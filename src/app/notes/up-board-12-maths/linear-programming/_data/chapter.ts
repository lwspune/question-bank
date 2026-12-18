import type { ChapterNote } from "@/app/notes/_types";

export const UP_MA_LP_CHAPTER: ChapterNote = {
  chapterName: "Linear Programming",
  title: "Linear Programming: UP Board Class 12 Maths",
  intro:
    "Linear Programming has 29 questions in this bank, all from UP Board Class 12 Maths papers of 2023 to 2026: 9 in 2023, 7 each in 2024 and 2025, and 6 in 2026. " +
    "27 of them are one task: shade the feasible region, find its corner points and test Z at each. " +
    "Several problems repeat with the same constraints and a new Z. " +
    "Three have no feasible region and four an unbounded one, so learn the special cases as well as the routine. " +
    "The other 2, both from 2023, solve inequalities on their own.",
  cardBlurb:
    "Linear inequalities and half-planes, and the graphical corner point method, including unbounded and empty regions.",
  subtopicOrder: ["upm-lp-inequalities", "upm-lp-graphical"],
};
