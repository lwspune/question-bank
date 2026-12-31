import type { ChapterNote } from "@/app/notes/_types";

export const BITM_CN_CHAPTER: ChapterNote = {
  chapterName: "Complex Numbers",
  title: "Complex Numbers: BITSAT Maths",
  intro:
    "Complex Numbers has 9 past-year questions in BITSAT Maths: 4 EASY, 3 MODERATE and 2 HARD. " +
    "They use the modulus and the conjugate, the argument, pictures in the Argand plane and roots of unity. " +
    "Two habits solve most of them: write an unknown as a point, and use the form with a length and an angle. " +
    "Draw the plane when an argument or a distance is given. " +
    "A quick sketch often shows the answer before any algebra.",
  cardBlurb:
    "Modulus and conjugate, the triangle inequality, polar form and argument, loci in the Argand plane and roots of unity.",
  subtopicOrder: [
    "bitm-cn-modulus",
    "bitm-cn-argand",
  ],
};
