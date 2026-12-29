import type { ChapterNote } from "@/app/notes/_types";

export const KCP_SL_CHAPTER: ChapterNote = {
  chapterName: "Motion in a Straight Line",
  title: "Motion in a Straight Line: KCET Physics",
  intro:
    "Motion in a Straight Line has 5 past-year questions in KCET Physics from 2022 to 2026: 3 EASY, 1 MODERATE and 1 HARD. " +
    "Two of them are from 2026, and there was none in 2024. " +
    "They ask about averages, about velocity given as a formula, and about falling stones. " +
    "The equations of motion hold only for constant acceleration. " +
    "When velocity or position is given as a formula, differentiate instead.",
  cardBlurb:
    "Average speed and velocity, velocity and acceleration from a formula, and two stones dropped one after the other.",
  subtopicOrder: [
    "kcp-sl-average",
    "kcp-sl-acceleration",
  ],
};
