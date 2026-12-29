import type { ChapterNote } from "@/app/notes/_types";

export const KCM_II_CHAPTER: ChapterNote = {
  chapterName: "Indefinite Integration",
  title: "Indefinite Integration: KCET Maths",
  intro:
    "Indefinite Integration has 12 past-year questions in KCET Maths, from 2022 to 2026: 2 EASY and 10 MODERATE. " +
    "Substitution is the main tool, and the choice of the new letter is usually visible: look for a function whose derivative is also there. " +
    "Before you integrate, try to rewrite the expression, because a difference of cosines or a quotient of sines often turns into simple terms. " +
    "Partial fractions and two standard forms with squares complete the chapter. " +
    "If you are stuck, differentiate the options: one of them must give back the question.",
  cardBlurb:
    "Substitution, rewriting with trigonometric formulas, partial fractions, and standard forms with squares and roots.",
  subtopicOrder: [
    "kcm-ii-substitution",
    "kcm-ii-forms",
  ],
};
