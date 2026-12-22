import type { ChapterNote } from "@/app/notes/_types";

export const RRB_STATISTICS_CHAPTER: ChapterNote = {
  chapterName: "Statistics",
  title: "Statistics: RRB NTPC Maths",
  intro:
    "Statistics has 44 questions in the RRB NTPC Graduate bank, and each of the 24 shifts of March 2026 asked at least one. " +
    "Twelve are EASY, thirty MODERATE and only two HARD. " +
    "Twenty-three of them hand you a grouped table with classes such as 20-30, and the work is then a known formula plus careful arithmetic. " +
    "With about 54 seconds a question and a third of a mark lost for a wrong answer, the time goes in the multiplying, so every page here pairs the full method with a quicker check: deviations that must add to zero, a mode that leans towards the busier neighbour, and a median that sits one third of the way from the mean to the mode.",
  cardBlurb:
    "Mean of a table, a missing frequency, mean deviation and standard deviation, the median and mode of lists and grouped tables, and the empirical relation.",
  subtopicOrder: ["rrb-st-mean", "rrb-st-median", "rrb-st-mode", "rrb-st-empirical"],
};
