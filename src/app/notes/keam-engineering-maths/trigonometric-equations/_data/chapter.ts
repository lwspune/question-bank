import type { ChapterNote } from "@/app/notes/_types";

export const KEM_TE_CHAPTER: ChapterNote = {
  chapterName: "Trigonometric Equations",
  title: "Trigonometric Equations: KEAM Engineering Maths",
  intro:
    "Trigonometric Equations has 7 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 5 EASY and 2 MODERATE. " +
    "It is a small chapter, and each question gives an interval for the angle. The interval is not decoration, because it selects the answer from many possible angles. " +
    "First bring the equation to one function equal to one number. Then find the range of the whole angle inside the function, and only after this write the solutions. " +
    "If the equation contains two different functions, change one of them or divide. " +
    "You can also substitute the options, since the angles are familiar ones.",
  cardBlurb:
    "Solving for an angle in a given interval, equations with a shifted angle, changing one function into another, and quadratics in sine or cosine.",
  subtopicOrder: [
    "kem-te-interval",
    "kem-te-change",
  ],
};
