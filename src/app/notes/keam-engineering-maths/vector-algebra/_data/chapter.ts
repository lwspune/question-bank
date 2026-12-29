import type { ChapterNote } from "@/app/notes/_types";

export const KEM_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: KEAM Engineering Maths",
  intro:
    "Vector Algebra has 70 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 54 EASY, 16 MODERATE and none HARD. " +
    "The dot product carries the chapter. More than half of the questions use it in some form, to find an angle, a length or an unknown component. " +
    "Before you write out components, check whether the question gives only lengths and angles. If it does, squaring a sum or taking the difference of two squares is much faster than any determinant. " +
    "When components are given, the work is short but the signs are easy to lose, so write the three products in a line and add them once. " +
    "The options usually offer the same number with a different sign or factor, so check the length of your answer at the end.",
  cardBlurb:
    "Position vectors and ratios, collinear vectors, angles and projections by the dot product, lengths of sums, areas and perpendicular vectors by the cross product, and volume.",
  subtopicOrder: [
    "kem-va-position",
    "kem-va-dot",
    "kem-va-sums",
    "kem-va-cross",
  ],
};
