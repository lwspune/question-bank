import type { ChapterNote } from "@/app/notes/_types";

export const KCM_MX_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: KCET Maths",
  intro:
    "Matrices has 19 past-year questions in KCET Maths, from 2022 to 2026: 11 EASY and 8 MODERATE. " +
    "The numbers inside the matrices are small, and many questions have no numbers at all. " +
    "KCET likes a matrix with a simple square, such as A squared equal to A, 2A, I or O. Find the square first, and any power follows. " +
    "It also asks for definitions, so learn the names of the special matrices exactly. " +
    "Remember that order matters in a product, and that the inverse and the transpose of a product reverse it.",
  cardBlurb:
    "Order and types of matrices, equal matrices, powers from a simple square, symmetric and skew symmetric matrices, and inverses.",
  subtopicOrder: [
    "kcm-mx-types",
    "kcm-mx-powers",
    "kcm-mx-inverse",
  ],
};
