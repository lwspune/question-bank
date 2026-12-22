import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_MT_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: Karnataka II PUC Maths",
  intro:
    "Matrices has 11 questions in this bank, all from Karnataka II PUC board papers of 2024 to 2026: three from 2024, two from 2025 and six from the two 2026 papers, three each in March and April. " +
    "Every paper set this chapter in the same three places. Part A had one MCQ, on building a 2 × 2 matrix from a rule for its elements (2024, 2025) or counting the orders of a matrix with a prime number of elements (2026). " +
    "Part C had a 3-mark question to write a 2 × 2 matrix as a symmetric plus a skew symmetric matrix. " +
    "Part D had a 5-mark verification: A + (B − C) = (A + B) − C for three 3 × 3 matrices in 2024, and (AB)′ = B′A′ for a column times a row in 2025 and both 2026 papers. " +
    "Two 2025 questions came back in March 2026: the same matrix to split, and the same pair to verify, word for word. " +
    "None of this needs a trick, so marks are lost only on a sign, a missing half, or a verification that never works out its second side.",
  cardBlurb:
    "Order and types, matrices built from a rule for their elements, adding and scaling, the transpose and its rules, and splitting a square matrix into symmetric and skew symmetric parts.",
  subtopicOrder: [
    "kam-mt-types",
    "kam-mt-addition",
    "kam-mt-transpose",
    "kam-mt-symmetric",
  ],
};
