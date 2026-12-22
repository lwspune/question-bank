import type { ChapterNote } from "@/app/notes/_types";

export const RRU_TIME_WORK_CHAPTER: ChapterNote = {
  chapterName: "Time and Work",
  title: "Time and Work: RRB NTPC Undergraduate Maths",
  intro:
    "Time and Work has 68 questions in the RRB NTPC Undergraduate bank, and every one of the 32 shifts of May and June 2026 asked at least one. " +
    "Forty are EASY, 27 MODERATE and only one is HARD. " +
    "CBT 1 gives about 54 seconds a question and takes a third of a mark for a wrong answer, so the aim is a fast method you can trust. " +
    "Almost every row is one idea: a worker or a pipe does a fixed share of the job each day or hour, and the shares add. " +
    "Calling the whole job the LCM of the given times turns every share into whole units. " +
    "Watch the tanks: 13 of the 36 tank questions hide a filling tap and an emptying tap that cancel each other out.",
  cardBlurb:
    "One day's work and LCM units, a worker who leaves early or near the end, man-days and wages, men written as women, net rate of pipes and leaks, pairs of pipes, and tanks filled in stretches or in turns.",
  subtopicOrder: ["rru-tw-joining", "rru-tw-mandays", "rru-tw-pipes", "rru-tw-phases"],
};
