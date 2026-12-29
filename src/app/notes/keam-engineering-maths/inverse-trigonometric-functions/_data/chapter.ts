import type { ChapterNote } from "@/app/notes/_types";

export const KEM_IT_CHAPTER: ChapterNote = {
  chapterName: "Inverse Trigonometric Functions",
  title: "Inverse Trigonometric Functions: KEAM Engineering Maths",
  intro:
    "Inverse Trigonometric Functions has 55 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 40 EASY, 15 MODERATE and none HARD. " +
    "An inverse function gives back an angle, and it always gives the angle in one fixed range. Most wrong answers here are correct angles in the wrong range. " +
    "So keep the ranges in mind: inverse sine and inverse tangent give angles between minus 90° and 90°, and inverse cosine gives angles from 0° to 180°. " +
    "When the inverse sine and the inverse cosine of the same number appear, their sum removes one of them. " +
    "Everything else is a small right triangle or the formula for the tangent of a sum.",
  cardBlurb:
    "Principal values, domain and range, ratios of an inverse from a right triangle, the sum equal to π/2, and adding or subtracting inverse tangents.",
  subtopicOrder: [
    "kem-it-principal",
    "kem-it-triangle",
    "kem-it-complement",
    "kem-it-tangents",
  ],
};
