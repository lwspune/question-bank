import type { ChapterNote } from "@/app/notes/_types";

export const KCM_AD_CHAPTER: ChapterNote = {
  chapterName: "Application of Derivatives",
  title: "Application of Derivatives: KCET Maths",
  intro:
    "Application of Derivatives has 16 past-year questions in KCET Maths, from 2022 to 2026: 8 EASY and 8 MODERATE. " +
    "Three uses cover almost all of them: rates of change, increasing or decreasing functions, and greatest or least values. " +
    "The first line is always a derivative. After that the work is to factorise it and read its sign. " +
    "When the options are intervals or points, testing them is often faster than solving. " +
    "Check the units and the domain, because the wrong options are built from them.",
  cardBlurb:
    "Rates of change, motion, slope of a curve, intervals of increase and decrease, maxima, minima and points of inflexion.",
  subtopicOrder: [
    "kcm-ad-rates",
    "kcm-ad-monotonic",
    "kcm-ad-extrema",
  ],
};
