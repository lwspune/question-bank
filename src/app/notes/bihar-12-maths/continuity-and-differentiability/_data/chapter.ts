import type { ChapterNote } from "@/app/notes/_types";

export const BH_MA_CD_CHAPTER: ChapterNote = {
  chapterName: "Continuity and Differentiability",
  title: "Continuity and Differentiability: Bihar Board Class 12 Maths",
  intro:
    "Continuity and Differentiability has 78 questions in this bank, the second most in Bihar Board Class 12 Maths, from the papers of 2023 to 2026, rising from 18 a year to 22 in 2026. " +
    "Sixty are one-mark MCQs, 15 are 2-mark answers and 3 are 5-mark answers, and none asks about continuity itself: every one is a derivative. " +
    "The chain rule leads with 29, seven of them functions that are really constants (a limit, sec²x − tan²x, a sum of cubes over itself), whose derivative is 0. " +
    "Implicit and inverse trigonometric functions follow with 18, then exponentials and logs with 15, where log xⁿ alone was set four times. " +
    "All three 5-mark answers are logarithmic differentiation: (sin x)^(cos x) + (cos x)^(sin x), (sin y)^x = (cos x)^y and x^y + y^x = 1.",
  cardBlurb:
    "The chain rule, implicit and inverse trigonometric functions, exponentials and logs, logarithmic differentiation, parametric forms and second derivatives.",
  subtopicOrder: [
    "bhm-cd-chain",
    "bhm-cd-implicit",
    "bhm-cd-explog",
    "bhm-cd-logdiff",
    "bhm-cd-parametric",
    "bhm-cd-second",
  ],
};
