import type { ChapterNote } from "@/app/notes/_types";

export const KCP_RY_CHAPTER: ChapterNote = {
  chapterName: "Ray Optics",
  title: "Ray Optics: KCET Physics",
  intro:
    "Ray Optics has 23 past-year questions in KCET Physics from 2022 to 2026: 11 EASY and 12 MODERATE. " +
    "Lenses bring the most, and prisms come almost every year. " +
    "Most questions need one formula and careful signs. " +
    "Red light appears twice as an answer, because it is bent the least. " +
    "Draw the ray first, even when the question gives only numbers.",
  cardBlurb:
    "Mirrors, refraction and total internal reflection, lenses and their power, prisms, the microscope and the telescope.",
  subtopicOrder: [
    "kcp-ry-reflection",
    "kcp-ry-lenses",
    "kcp-ry-prism",
  ],
};
