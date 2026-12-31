import type { ChapterNote } from "@/app/notes/_types";

export const BITM_QE_CHAPTER: ChapterNote = {
  chapterName: "Quadratic Equations",
  title: "Quadratic Equations: BITSAT Maths",
  intro:
    "Quadratic Equations has 9 past-year questions in BITSAT Maths: 5 EASY, 3 MODERATE and 1 HARD. " +
    "One group uses the sum and product of the roots. " +
    "The other asks about their nature, their signs or where they lie on the number line. " +
    "You rarely need to find the roots themselves. " +
    "A quick look at the discriminant and at the value of the quadratic at one point usually settles it.",
  cardBlurb:
    "Sum and product of roots, new equations from old roots, signs and location of roots, and equations solved by substitution.",
  subtopicOrder: [
    "bitm-qe-coeff",
    "bitm-qe-nature",
  ],
};
