import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: Bihar Board Class 12 Maths",
  intro:
    "Vector Algebra has 58 questions in this bank, the third most in Bihar Board Class 12 Maths, from the papers of 2023 to 2026: 18, 16, 10 and 14 a year. " +
    "Forty-four are one-mark MCQs, 11 are 2-mark answers and 3 are 5-mark answers. " +
    "The two products carry the chapter: the dot product has 27 questions, most of them a single line of multiplying and adding, and the cross product has 20, including six scalar triple products. " +
    "The other 11 are lengths, unit vectors, direction cosines and adding vectors. " +
    "Two of the three 5-mark answers are scalar triple products worked by one determinant, and the third proves |a × b|² + (a·b)² = a²b².",
  cardBlurb:
    "Magnitude and unit vectors, adding vectors, components and direction cosines, the dot product and projection, the cross product, area and the scalar triple product.",
  subtopicOrder: [
    "bhm-va-types",
    "bhm-va-addition",
    "bhm-va-components",
    "bhm-va-dot",
    "bhm-va-cross",
  ],
};
