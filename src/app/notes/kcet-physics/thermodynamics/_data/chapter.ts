import type { ChapterNote } from "@/app/notes/_types";

export const KCP_TD_CHAPTER: ChapterNote = {
  chapterName: "Thermodynamics",
  title: "Thermodynamics: KCET Physics",
  intro:
    "Thermodynamics has 7 past-year questions in KCET Physics from 2022 to 2026: 5 EASY, 1 MODERATE and 1 HARD. " +
    "The 2026 paper alone asked 3 of them, all about naming and recognising processes. " +
    "Most questions test definitions: what stays constant, and what depends only on the state. " +
    "The two harder ones read an area or a temperature from a pressure-volume graph. " +
    "Learn the four processes in one table, and the EASY marks are safe.",
  cardBlurb:
    "The first law and state functions, the four processes, work as an area, the second law, and the efficiency of a Carnot engine.",
  subtopicOrder: [
    "kcp-td-processes",
    "kcp-td-second",
  ],
};
