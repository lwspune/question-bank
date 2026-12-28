import type { ChapterNote } from "@/app/notes/_types";

export const KEM_SL_CHAPTER: ChapterNote = {
  chapterName: "Straight Lines",
  title: "Straight Lines: KEAM Engineering Maths",
  intro:
    "Straight Lines has 47 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 39 EASY, 8 MODERATE and none HARD. " +
    "It is one of the safest chapters in the paper, because the questions are short and the methods repeat from year to year. " +
    "Every line needs two facts, usually a slope and a point. So ask first which two facts the question gives, and choose the form that uses them directly. " +
    "For a perpendicular or a parallel line you can copy the coefficients and find only the constant. " +
    "Then substitute the given point in your answer. This check takes five seconds and catches nearly every sign mistake.",
  cardBlurb:
    "Slope and collinear points, equations of a line, intercept and normal form, parallel and perpendicular lines, distance, foot of the perpendicular and midpoints.",
  subtopicOrder: [
    "kem-sl-equation",
    "kem-sl-forms",
    "kem-sl-parallel",
    "kem-sl-distance",
  ],
};
