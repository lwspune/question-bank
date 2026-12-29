import type { ChapterNote } from "@/app/notes/_types";

export const KCM_SE_CHAPTER: ChapterNote = {
  chapterName: "Sets",
  title: "Sets: KCET Maths",
  intro:
    "Sets has 8 past-year questions in KCET Maths, from 2022 to 2026, and all of them are EASY. " +
    "KCET likes the number of subsets, so learn one idea well: every element is either in or out, which gives two choices for each element. " +
    "The other questions ask you to list small sets, take a union or a difference, or say how small or large a union can be. " +
    "There is no negative marking and about 80 seconds a question, so these are marks to collect early in the paper. " +
    "Most slips come from one word: non-empty, only, at least or minimum.",
  cardBlurb:
    "Counting subsets, comparing two power sets, listing and combining small sets, and the smallest and largest size of a union.",
  subtopicOrder: [
    "kcm-se-subsets",
    "kcm-se-operations",
  ],
};
