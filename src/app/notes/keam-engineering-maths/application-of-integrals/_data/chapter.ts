import type { ChapterNote } from "@/app/notes/_types";

export const KEM_AI_CHAPTER: ChapterNote = {
  chapterName: "Application of Integrals",
  title: "Application of Integrals: KEAM Engineering Maths",
  intro:
    "Application of Integrals has 16 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 13 EASY, 3 MODERATE and none HARD. " +
    "Every one of them asks for an area. The integration itself is short, so the real work is to see the region. " +
    "Make a small sketch, find where the curves meet, and decide which curve is on top. " +
    "Many regions are triangles, trapeziums, or parts of a circle or an ellipse, and for these a formula from geometry is faster than an integral. " +
    "An area is never negative. If your integral is negative, or zero, part of the region was below the axis.",
  cardBlurb:
    "Area under a curve, graphs made of pieces, area between two curves, and parts of a circle or an ellipse.",
  subtopicOrder: [
    "kem-ai-under",
    "kem-ai-between",
  ],
};
