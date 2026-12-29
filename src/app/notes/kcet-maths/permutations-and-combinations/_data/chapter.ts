import type { ChapterNote } from "@/app/notes/_types";

export const KCM_PC_CHAPTER: ChapterNote = {
  chapterName: "Permutations and Combinations",
  title: "Permutations and Combinations: KCET Maths",
  intro:
    "Permutations and Combinations has 7 past-year questions in KCET Maths, from 2022 to 2026: 4 EASY and 3 MODERATE. " +
    "First decide whether order matters. " +
    "Different people on different chairs, words and numbers are arrangements. Diagonals, chords and triangles are selections. " +
    "Then fill the restricted places first, such as the first letter, the last digit or the chairs for one group. " +
    "The numbers are small, so after you get an answer you can often check it by listing a smaller case.",
  cardBlurb:
    "Words and numbers with fixed places, repeated letters, dictionary order, seats for two groups, and counting diagonals, chords and triangles.",
  subtopicOrder: [
    "kcm-pc-arrangements",
    "kcm-pc-selections",
  ],
};
