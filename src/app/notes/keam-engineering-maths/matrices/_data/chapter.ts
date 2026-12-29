import type { ChapterNote } from "@/app/notes/_types";

export const KEM_MX_CHAPTER: ChapterNote = {
  chapterName: "Matrices",
  title: "Matrices: KEAM Engineering Maths",
  intro:
    "Matrices has 27 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 22 EASY, 5 MODERATE and none HARD. " +
    "Most questions ask you to multiply two small matrices and compare one entry. Choose that entry with care, because the easiest one is often enough. " +
    "The harder ones look like long work and are not. A high power means that some low power is simple, so find the square first. " +
    "An equation in a matrix gives the inverse in one step, when you multiply it by the inverse. " +
    "Keep the order of a product fixed at all times, since AB and BA are different.",
  cardBlurb:
    "Order and entries of a product, powers of a matrix, symmetric and skew-symmetric parts, transposes, singular matrices and inverses.",
  subtopicOrder: [
    "kem-mx-product",
    "kem-mx-transpose",
    "kem-mx-inverse",
  ],
};
