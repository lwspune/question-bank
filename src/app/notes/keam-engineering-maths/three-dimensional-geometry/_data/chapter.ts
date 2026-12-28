import type { ChapterNote } from "@/app/notes/_types";

export const KEM_TD_CHAPTER: ChapterNote = {
  chapterName: "Three Dimensional Geometry",
  title: "Three Dimensional Geometry: KEAM Engineering Maths",
  intro:
    "Three Dimensional Geometry has 68 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 51 EASY, 17 MODERATE and none HARD. " +
    "In these papers the chapter is almost entirely about straight lines, so plane formulas are not where the marks are. " +
    "Two things describe any line: one point on it and one direction. Read both from the equation before you do anything else. " +
    "KEAM likes to print the equation in an untidy form, with a number in front of a letter or a letter with a minus sign, and the direction is then not what it seems. " +
    "Make each numerator plain first. After that, the angle, the meeting point and the distance need only short arithmetic.",
  cardBlurb:
    "Direction cosines and ratios, equations of lines in vector and symmetric form, points on a line, angles between lines, intersection, coplanar lines and shortest distance.",
  subtopicOrder: [
    "kem-td-direction",
    "kem-td-line",
    "kem-td-angle",
    "kem-td-meet",
  ],
};
