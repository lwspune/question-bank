import type { ChapterNote } from "@/app/notes/_types";

export const RJ_MA_MT_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: Rajasthan Board Class 12 Maths",
  intro:
    "Matrices has 13 questions in this bank, all from the Rajasthan Board Class 12 papers of 2020, 2023, 2025 and 2026. " +
    "Nine are one-mark parts of Section A (MCQs, a blank and very short answers), and four are 2-mark short answers, one in each of those papers. " +
    "The objective parts test exact conditions and quick working: the number of elements of an m × n matrix, when a matrix is a column or a square matrix, 2A − B, a product of two small matrices, and the letters in a matrix equation. " +
    "The short answers built a matrix from a rule for its elements, solved for x and y, found AAᵀ and verified A′A = I. " +
    "The same column equation came as a 2023 blank and again as the 2026 Q6. " +
    "The 2020 paper was set on the old RBSE syllabus, but both its matrix questions are still in the NCERT book. " +
    "Marks are lost on rows and columns swapped, a sign dropped while subtracting a negative element, and a verification with no final line.",
  cardBlurb:
    "Order and types of matrices, equal matrices and the equations they give, adding and scaling, row into column products, and the transpose with A′A = I.",
  subtopicOrder: [
    "rjm-mt-types",
    "rjm-mt-equality",
    "rjm-mt-addition",
    "rjm-mt-multiplication",
    "rjm-mt-transpose",
  ],
};
