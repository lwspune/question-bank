import type { ChapterNote } from "@/app/notes/_types";

export const KCM_DI_CHAPTER: ChapterNote = {
  chapterName: "Definite Integration",
  title: "Definite Integration: KCET Maths",
  intro:
    "Definite Integration has 16 past-year questions in KCET Maths, from 2022 to 2026: 8 EASY, 7 MODERATE and 1 HARD. " +
    "Nearly half of them need no integration at all, because a property gives the answer. " +
    "So look at the limits first. If they are opposite numbers, test for an odd function. If the integrand has a partner under the change to a plus b minus x, add the two. " +
    "For the rest, change the limits together with the letter. " +
    "A greatest integer or a modulus is a picture question: draw the steps or the two lines.",
  cardBlurb:
    "Substitution with new limits, limits of sums, greatest integer and modulus integrals, odd functions, and the a + b − x property.",
  subtopicOrder: [
    "kcm-di-evaluate",
    "kcm-di-properties",
  ],
};
