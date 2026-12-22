import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_TIME_WORK_CHAPTER: ChapterNote = {
  chapterName: "Time and Work",
  title: "Time and Work: SSC CHSL Maths",
  intro:
    "Time and Work has 31 questions in the SSC CHSL Tier I bank, 21 of them from the 2025 shifts, and it came up in 22 of the 24 shifts, including all nine shifts from 2024. " +
    "Nineteen are EASY, ten MODERATE and two HARD. Tier I allows about 36 seconds a question, so the method you reach for first decides the mark. " +
    "One idea runs through the whole chapter: a worker who needs n days does one n-th of the job each day, and these daily shares add up where days never do. " +
    "The quickest way to use it is to call the whole job the LCM of the given times, so every share becomes a whole number of units and no fractions appear. Each fast route here also says when it is safe and when it breaks.",
  cardBlurb:
    "Daily work and the LCM unit method, product over sum, a missing worker, pairs, efficiency ratios, k times as fast, man-days, men and boys, workers who leave, alternate days and pipes.",
  subtopicOrder: ["chsl-tw-rates", "chsl-tw-efficiency", "chsl-tw-stages"],
};
