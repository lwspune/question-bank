import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: MP Board Class 12 Maths",
  intro:
    "Vector Algebra has 27 questions in this bank, all from MP Board Class 12 Maths papers of 2023 to 2026. " +
    "Every paper gave the chapter the same seven marks: three one-mark objective parts and two written questions of 2 marks, each with its OR. " +
    "Eleven rows are objective parts (three MCQs, two blanks, two true or false lines and four one-line answers) and 16 are written answers; the triangle-law blank was printed in 2023 and again in 2025 and is stored once. " +
    "The dot product carries the chapter, with an angle between two vectors on every paper and a projection on three of them, and the cross product comes next, with a written area or determinant in 2023, 2024 and 2026. " +
    "Each written answer is two or three lines of working, so marks are lost on small slips: the minus sign in front of the j term, i × k = −j, dividing by the wrong length in a projection, or giving only the plus root for a unit vector.",
  cardBlurb:
    "What a vector is and its kinds, magnitude and unit vectors, the triangle law, components and direction cosines, the dot product, angle and projection, and the cross product and area.",
  subtopicOrder: [
    "mpm-va-types",
    "mpm-va-addition",
    "mpm-va-components",
    "mpm-va-dot",
    "mpm-va-cross",
  ],
};
