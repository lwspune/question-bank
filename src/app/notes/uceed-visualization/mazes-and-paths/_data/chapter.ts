import type { ChapterNote } from "@/app/notes/_types";

export const UCEED_VS_MZ_CHAPTER: ChapterNote = {
  chapterName: "Mazes and Paths",
  title: "Mazes and Paths: UCEED",
  intro:
    "Mazes and Paths has 21 past-year questions in UCEED Part A, from 2015 to 2026, 12 of them MODERATE and 9 HARD. " +
    "They ask whether a figure can be drawn in one stroke, how many routes lead from one point to another, where a walker ends after a list of turns, and which tangled path leads where. " +
    "One rule (count the odd points) settles every one-stroke question; the rest need patient, written tracing, one turn or one crossing at a time.",
  cardBlurb:
    "One-stroke figures and round trips, counting routes and knight moves, following turns on a map, and tracing tangled paths and tubes.",
  subtopicOrder: ["ucv-mz-routes", "ucv-mz-mazes"],
};
