import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_IN_CHAPTER: ChapterNote = {
  chapterName: "Integrals",
  title: "Integrals: Bihar Board Class 12 Maths",
  intro:
    "Integrals has 138 questions in this bank, the most of any Bihar Board Class 12 Maths chapter, from the papers of 2023 to 2026, with 34 or 35 each year. " +
    "Three in four are one-mark MCQs, so speed with the standard forms decides most of the marks; the rest are 28 two-mark answers and 4 five-mark answers. " +
    "Properties of definite integrals lead with 24: six MCQs put an odd power of sin x times a power of cos x over [−1, 1], whose value is always 0, and four put √(cos x)/(√(sin x) + √(cos x)) or a close relative over [0, π/2], whose value is π/4. " +
    "Substitution (22) and the standard integrals (20) come next, then trigonometric identities (19) and definite integrals worked directly (17). " +
    "The written answers are short: a substitution, a product of sines and cosines, or a definite integral by the a − x property, with a proof such as the integral of √(tan x) + √(cot x) for 5 marks.",
  cardBlurb:
    "Standard integrals, substitution, trigonometric identities, partial fractions, integration by parts, and definite integrals with their properties.",
  subtopicOrder: [
    "bhm-in-inverse",
    "bhm-in-substitution",
    "bhm-in-trig",
    "bhm-in-particular",
    "bhm-in-partial",
    "bhm-in-parts",
    "bhm-in-special",
    "bhm-in-fundamental",
    "bhm-in-defsub",
    "bhm-in-properties",
  ],
};
