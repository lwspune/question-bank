import type { ChapterNote } from "@/app/notes/_types";

export const KCM_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: KCET Maths",
  intro:
    "Vector Algebra has 17 past-year questions in KCET Maths, from 2022 to 2026: 12 EASY, 4 MODERATE and 1 HARD. " +
    "The dot product does most of the work: it gives lengths, angles, projections and the test for a right angle. " +
    "The cross product comes next, very often together with the dot product in one identity. " +
    "Squaring a length is the usual first step, because a square opens into dot products. " +
    "Two questions on the scalar triple product were left out of the marks in 2024 as outside the syllabus, so study it last.",
  cardBlurb:
    "Lengths of sums, perpendicular vectors, projections, the identity linking both products, and equations with vectors.",
  subtopicOrder: [
    "kcm-va-dot",
    "kcm-va-cross",
  ],
};
