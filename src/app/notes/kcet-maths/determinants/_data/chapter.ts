import type { ChapterNote } from "@/app/notes/_types";

export const KCM_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: KCET Maths",
  intro:
    "Determinants has 20 past-year questions in KCET Maths, from 2022 to 2026: 12 EASY, 7 MODERATE and 1 HARD. " +
    "It is one of the most regular chapters, with four questions in every year. " +
    "Learn three rules about size first: what happens to the determinant when you take a multiple, an inverse or an adjoint. " +
    "The area of a triangle and the number of solutions of two equations are easy marks. " +
    "When a 3 by 3 determinant looks heavy, take out a common factor, or put in the number that makes a row zero.",
  cardBlurb:
    "Expanding determinants, unknown entries, limits and derivatives, size rules, adjoints, area of a triangle and systems of equations.",
  subtopicOrder: [
    "kcm-dt-evaluate",
    "kcm-dt-properties",
    "kcm-dt-applications",
  ],
};
