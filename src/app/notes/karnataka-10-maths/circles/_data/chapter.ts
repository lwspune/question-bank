import type { ChapterNote } from "@/app/notes/_types";

export const KT_MA_CI_CHAPTER: ChapterNote = {
  chapterName: "Circles",
  title: "Circles: Karnataka SSLC Maths",
  intro:
    "Circles has 6 questions in this bank, all from Karnataka SSLC Exam 1 papers of 2023 to 2026. " +
    "Two are MCQs read off a figure (2023 and 2024). Two are the chapter's two theorems, proved in full: the equal tangents from an external point in 2023 and the tangent perpendicular to the radius in 2025. " +
    "The other two are short written sums on angles and lengths (2025 and 2026). " +
    "Everything rests on one fact: the tangent is perpendicular to the radius at the point of contact. " +
    "In a proof, marks go to the Given, To prove, Construction and Proof headings, a reason beside every step, and the right congruence rule (RHS). In a sum, write the reason beside each right angle and end with the unit.",
  cardBlurb:
    "Secant, tangent and point of contact, the right angle at the point of contact and its proof, and the two equal tangents from an outside point.",
  subtopicOrder: [
    "ktm-ci-tangent",
    "ktm-ci-external",
  ],
};
