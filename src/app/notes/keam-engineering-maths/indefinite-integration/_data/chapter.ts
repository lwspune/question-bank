import type { ChapterNote } from "@/app/notes/_types";

export const KEM_II_CHAPTER: ChapterNote = {
  chapterName: "Indefinite Integration",
  title: "Indefinite Integration: KEAM Engineering Maths",
  intro:
    "Indefinite Integration has 83 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 51 EASY, 31 MODERATE and only 1 HARD. " +
    "Every one of the 17 shifts asked four to six of them. Most need a single good first move, and the rest of the working is two or three lines. " +
    "The five options usually agree on the shape of the answer and differ in a sign or a constant factor, so the coefficient deserves as much care as the method. " +
    "When two options look close, differentiate one of them. The derivative of the right option is the integrand, and this check is often faster than integrating.",
  cardBlurb:
    "Simplifying before integrating, trigonometric integrals, substitution, logarithmic forms, partial fractions, integration by parts and the e to the x pattern.",
  subtopicOrder: [
    "kem-ii-simplify",
    "kem-ii-trig",
    "kem-ii-substitution",
    "kem-ii-logarithm",
    "kem-ii-create",
    "kem-ii-standard",
    "kem-ii-parts",
    "kem-ii-reverse",
  ],
};
