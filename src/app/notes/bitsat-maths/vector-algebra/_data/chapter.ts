import type { ChapterNote } from "@/app/notes/_types";

export const BITM_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: BITSAT Maths",
  intro:
    "Vector Algebra has 6 past-year questions here: 2 EASY, 3 MODERATE and 1 HARD. " +
    "The three products do all the work: dot for angles and projections, cross for areas and perpendiculars, triple for volume and coplanarity. " +
    "Know what each product gives (a number or a vector) before you write it. " +
    "Most questions fall to one identity.",
  cardBlurb:
    "Projections, cross product magnitude and Lagrange's identity, triple products and vectors in a plane.",
  subtopicOrder: [
    "bitm-va-products",
  ],
};
