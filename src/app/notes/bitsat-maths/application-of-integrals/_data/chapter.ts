import type { ChapterNote } from "@/app/notes/_types";

export const BITM_AI_CHAPTER: ChapterNote = {
  chapterName: "Application of Integrals",
  title: "Application of Integrals: BITSAT Maths",
  intro:
    "Application of Integrals has 9 past-year questions in BITSAT Maths: 3 EASY, 5 MODERATE and 1 HARD. " +
    "All of them ask for an area bounded by curves and lines. " +
    "Draw a rough figure first and mark where the curves meet. " +
    "Then decide which curve is on top, and split the region where that changes. " +
    "Sometimes strips parallel to the X-axis give one clean integral where vertical strips need two.",
  cardBlurb:
    "Area under a curve, area between two curves, regions that need splitting and integration along the Y-axis.",
  subtopicOrder: [
    "bitm-ai-under",
    "bitm-ai-between",
  ],
};
