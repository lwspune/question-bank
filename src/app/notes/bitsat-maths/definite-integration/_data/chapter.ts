import type { ChapterNote } from "@/app/notes/_types";

export const BITM_DI_CHAPTER: ChapterNote = {
  chapterName: "Definite Integration",
  title: "Definite Integration: BITSAT Maths",
  intro:
    "Definite Integration has 6 past-year questions here: 3 of them EASY and 3 MODERATE. " +
    "Some are direct evaluations: a limit of sums, partial fractions or a trigonometric substitution. " +
    "The rest are short if you use a symmetry property instead of finding an antiderivative. " +
    "Look for the property before you integrate.",
  cardBlurb:
    "Limit of sums, partial fractions, trigonometric substitution and the reflection property.",
  subtopicOrder: [
    "bitm-di-evaluate",
    "bitm-di-properties",
  ],
};
