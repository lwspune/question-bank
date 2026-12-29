import type { ChapterNote } from "@/app/notes/_types";

export const KEM_PC_CHAPTER: ChapterNote = {
  chapterName: "Permutations and Combinations",
  title: "Permutations and Combinations: KEAM Engineering Maths",
  intro:
    "Permutations and Combinations has 43 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 29 EASY, 14 MODERATE and none HARD. " +
    "The first decision is always the same: does the order matter? Seats, digits and letters have an order. Teams, committees and handshakes do not. " +
    "The second decision is where to begin, and the answer is the place with the most restrictions. In a number, this is the first digit when 0 is available. " +
    "About a third of the chapter is only about the symbols, where you cancel factorials and compare. " +
    "Small counts can be checked by listing, and it is worth doing.",
  cardBlurb:
    "Working with nPr and nCr, forming numbers with and without repetition, words and rows, committees, handshakes, diagonals and equal groups.",
  subtopicOrder: [
    "kem-pc-symbols",
    "kem-pc-numbers",
    "kem-pc-arrange",
    "kem-pc-select",
  ],
};
