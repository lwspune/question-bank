import type { ChapterNote } from "@/app/notes/_types";

export const MP_MA_MT_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: MP Board Class 12 Maths",
  intro:
    "Matrices has 22 questions in this bank, all from the MP Board Class 12 papers of 2023 to 2026: 5, 6, 6 and 5 a year. " +
    "Fourteen are one-mark objective parts (MCQs, blanks, true or false and one-line definitions), and eight are written answers. " +
    "Every year one whole written question and its OR came from this chapter: Q8 for 2 marks in 2023, 2024 and 2025, and Q16 for 3 marks in 2026. " +
    "Those answers are short calculations: a product, a transpose, solving a matrix equation for its entries, or showing that a matrix is skew symmetric. " +
    "The true or false parts test exact statements, such as diagonal matrices of the same order commuting and the inverse being unique. " +
    "Marks go on the order of a product, a sign lost while subtracting, and a verification that stops before its last line.",
  cardBlurb:
    "Order and types, equal matrices, adding and scaling, row into column products, the transpose and its rules, symmetric and skew symmetric matrices, and the inverse.",
  subtopicOrder: [
    "mpm-mt-types",
    "mpm-mt-equality",
    "mpm-mt-addition",
    "mpm-mt-multiplication",
    "mpm-mt-transpose",
    "mpm-mt-symmetric",
    "mpm-mt-inverse",
  ],
};
