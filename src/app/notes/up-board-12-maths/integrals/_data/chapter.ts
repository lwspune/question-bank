import type { ChapterNote } from "@/app/notes/_types";

export const UP_MA_IN_CHAPTER: ChapterNote = {
  chapterName: "Integrals",
  title: "Integrals: UP Board Class 12 Maths",
  intro:
    "Integrals has 107 questions in this bank, the most of any UP Board Class 12 Maths chapter here, all from the papers of 2023 to 2026: 22 in 2023, 31 in 2024, 26 in 2025 and 28 in 2026. " +
    "A third of them, 36, use the properties of definite integrals, and four of those integrals keep returning: x/(a²cos²x + b²sin²x) on [0, π] seven times, log sin x on [0, π/2] five times, log(1 + tan x) on [0, π/4] four times and x sin x/(1 + cos²x) on [0, π] three times. " +
    "The indefinite methods follow: by parts 14, substitution 11, particular standard forms 11, partial fractions 9, trigonometric identities 7 and special forms 5. " +
    "The rest are definite integrals worked directly (8), by substitution (3), and one limit of a sum, plus 2 standard integrals. " +
    "Practise the four repeated proofs until each is automatic, since each has been set at least three times.",
  cardBlurb:
    "Standard integrals, substitution, partial fractions, integration by parts, and definite integrals with their properties.",
  subtopicOrder: [
    "upm-in-inverse",
    "upm-in-substitution",
    "upm-in-trig",
    "upm-in-particular",
    "upm-in-partial",
    "upm-in-parts",
    "upm-in-special",
    "upm-in-limit",
    "upm-in-fundamental",
    "upm-in-defsub",
    "upm-in-properties",
  ],
};
