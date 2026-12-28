import type { ChapterNote } from "@/app/notes/_types";

export const KEM_DF_CHAPTER: ChapterNote = {
  chapterName: "Differentiation",
  title: "Differentiation: KEAM Engineering Maths",
  intro:
    "Differentiation has 79 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 48 EASY, 30 MODERATE and only 1 HARD. " +
    "Most of them ask for the value of a derivative at one point, so you rarely need a tidy general formula. Differentiate, put the number in, and simplify after that. " +
    "The harder looking questions are usually long only until they are simplified: an identity, a log rule or the sign of a modulus turns them into a one line derivative. " +
    "Before you start, look at the function for a few seconds and ask whether it can be written more simply near the given point. That habit saves more time here than any formula.",
  cardBlurb:
    "Derivatives as limits, modulus functions, the product, quotient and chain rules, logarithmic, inverse trigonometric, implicit and parametric differentiation, and second derivatives.",
  subtopicOrder: [
    "kem-df-limit",
    "kem-df-modulus",
    "kem-df-rules",
    "kem-df-log",
    "kem-df-inverse",
    "kem-df-implicit",
    "kem-df-second",
  ],
};
