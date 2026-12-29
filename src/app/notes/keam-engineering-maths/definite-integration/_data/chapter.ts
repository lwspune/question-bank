import type { ChapterNote } from "@/app/notes/_types";

export const KEM_DI_CHAPTER: ChapterNote = {
  chapterName: "Definite Integration",
  title: "Definite Integration: KEAM Engineering Maths",
  intro:
    "Definite Integration has 60 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 38 EASY, 22 MODERATE and none HARD. " +
    "Few of these questions want a long integration. Many look impossible, with powers such as 2024 or 2026, and then fall to a property in two lines. " +
    "So look at the limits before you look at the function. If they are opposite numbers, test whether the function is odd or even. If they add to a familiar total, replace x by that total minus x. " +
    "When there is a modulus or a greatest integer bracket, break the interval first and integrate simple pieces. " +
    "Only when none of these works should you search for an antiderivative.",
  cardBlurb:
    "Direct evaluation, substitution with new limits, modulus and greatest integer integrals, odd and even functions, and the property that replaces x by a + b − x.",
  subtopicOrder: [
    "kem-di-evaluate",
    "kem-di-pieces",
    "kem-di-symmetry",
    "kem-di-replace",
  ],
};
