import type { ChapterNote } from "@/app/notes/_types";

export const KCM_AI_CHAPTER: ChapterNote = {
  chapterName: "Application of Integrals",
  title: "Application of Integrals: KCET Maths",
  intro:
    "Application of Integrals has 9 past-year questions in KCET Maths, from 2022 to 2026: 7 EASY and 2 MODERATE. " +
    "Each asks for an area, and the integrals are short, so the picture decides the mark. " +
    "Sketch the curve and the lines, find where they meet, and note which one is on top. " +
    "Use symmetry when a curve looks the same on both sides of an axis. " +
    "Two area questions between a line and a curve were left out of the marks in 2024 as outside the syllabus, but a region cut off by a line came again in 2025.",
  cardBlurb:
    "Area under a curve, area measured from the y-axis, a circle in parametric form, and areas between a curve and a line.",
  subtopicOrder: [
    "kcm-ai-under",
    "kcm-ai-between",
  ],
};
