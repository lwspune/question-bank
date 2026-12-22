import type { ChapterNote } from "@/app/notes/_types";

export const KA_MA_IN_CHAPTER: ChapterNote = {
  chapterName: "Integrals",
  title: "Integrals: Karnataka II PUC Maths",
  intro:
    "Integrals has 25 questions in this bank, all from Karnataka II PUC board papers of 2024 to 2026: seven from the 2024 paper, six from 2025, and twelve from the two 2026 papers (six each in March and April). " +
    "Eight are one-mark items, seven MCQs and a fill-in-the-blank, on the standard formulae, the eˣ form, integration by parts, odd functions and the integral of 1 over an interval." +
    "The written questions follow a fixed pattern. Every paper asked a partial-fraction integral with two linear factors (3 marks, and 2 marks in 2024), a 5-mark question that derives a standard integral such as the one for 1/(x² + a²) and then uses it, and a Part E question that proves the integral of f(x) from 0 to a equals that of f(a − x) and then evaluates an integral with it. " +
    "The 2025 and 2026 papers also set a 2-mark substitution. " +
    "Marks come in steps: in a derive-and-hence answer the substitution, the new dx and the return to x each earn their place, so write every one.",
  cardBlurb:
    "Standard formulae, substitution, the derived quotient and root forms, partial fractions, integration by parts and the eˣ form, and definite integrals with the a − x property.",
  subtopicOrder: [
    "kam-in-inverse",
    "kam-in-substitution",
    "kam-in-particular",
    "kam-in-partial",
    "kam-in-parts",
    "kam-in-special",
    "kam-in-fundamental",
    "kam-in-properties",
  ],
};
