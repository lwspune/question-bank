import type { ChapterNote } from "@/app/notes/_types";

export const BITM_AD_CHAPTER: ChapterNote = {
  chapterName: "Application of Derivatives",
  title: "Application of Derivatives: BITSAT Maths",
  intro:
    "Application of Derivatives has 12 past-year questions in BITSAT Maths: 6 EASY, 5 MODERATE and 1 HARD. " +
    "They ask for slopes of tangents and normals, rates of change, where a function rises or falls, and largest or smallest values. " +
    "In each case the first step is to write one quantity as a function of one variable. " +
    "After differentiating, check the sign of the result before you choose an option. " +
    "Geometry formulas for spheres, cones and cylinders are worth keeping ready.",
  cardBlurb:
    "Slopes of tangents and normals, increasing and decreasing functions, related rates, and maxima and minima.",
  subtopicOrder: [
    "bitm-ad-rates",
    "bitm-ad-extrema",
  ],
};
