import type { ChapterNote } from "@/app/notes/_types";

export const KEM_DT_CHAPTER: ChapterNote = {
  chapterName: "Determinants",
  title: "Determinants: KEAM Engineering Maths",
  intro:
    "Determinants has 37 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 22 EASY, 15 MODERATE and none HARD. " +
    "It is a chapter of two styles. Half of the questions need a careful expansion of a small determinant, where one wrong sign costs the mark. " +
    "The other half need no expansion at all, because the value follows from a rule about powers, inverses or the adjoint. " +
    "So look at what is given. If only the value of the determinant and the order are known, a rule is enough. " +
    "If the entries look frightening, search for two columns that are related.",
  cardBlurb:
    "Expanding and solving determinant equations, properties that give zero, the determinant of a product, power, inverse and adjoint, and systems of equations.",
  subtopicOrder: [
    "kem-dt-expand",
    "kem-dt-properties",
    "kem-dt-rules",
    "kem-dt-systems",
  ],
};
