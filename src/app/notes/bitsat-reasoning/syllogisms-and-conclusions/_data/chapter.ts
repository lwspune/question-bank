import type { ChapterNote } from "@/app/notes/_types";

export const BITR_SY_CHAPTER: ChapterNote = {
  chapterName: "Syllogisms and Conclusions",
  title: "Syllogisms and Conclusions: BITSAT Reasoning",
  intro:
    "Syllogisms and Conclusions has 10 past-year questions in BITSAT, with 9 EASY and 1 MODERATE. " +
    "You are given statements and asked which conclusions must be true, or which diagram shows how classes are related. " +
    "Treat every statement as true, even if it sounds odd, and add nothing from your own knowledge. " +
    "Draw circles for the classes whenever the statements use all, some or no. " +
    "When two conclusions are exact opposites, look for an either or answer.",
  cardBlurb:
    "Conclusions from statements, either or cases, syllogisms and Venn diagrams of classes.",
  subtopicOrder: [
    "bitr-sy-statements",
    "bitr-sy-syllogism",
  ],
};
