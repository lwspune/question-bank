import type { ChapterNote } from "@/app/notes/_types";

export const BITM_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: BITSAT Maths",
  intro:
    "Determinants has 9 past-year questions in BITSAT Maths: 1 EASY and 8 MODERATE. " +
    "Most of them are about linear equations: when there is one solution, none, or a solution other than zero. " +
    "The rest use the adjoint and the properties of determinants. " +
    "Look for a shortcut in the structure before you expand. " +
    "Adding and subtracting equations often settles a case faster than any formula.",
  cardBlurb:
    "Adjoint and its determinant, determinants that vanish, and conditions for the solutions of linear equations.",
  subtopicOrder: [
    "bitm-dt-props",
    "bitm-dt-linear",
  ],
};
