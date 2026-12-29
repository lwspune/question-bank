import type { ChapterNote } from "@/app/notes/_types";

export const KCM_TD_CHAPTER: ChapterNote = {
  chapterName: "Three Dimensional Geometry",
  title: "Three Dimensional Geometry: KCET Maths",
  intro:
    "Three Dimensional Geometry has 20 past-year questions in KCET Maths, from 2022 to 2026: 14 EASY and 6 MODERATE. " +
    "Every line is a point with a direction, and every plane is a point with a normal. " +
    "Once you have those, angles come from a dot product and distances from one formula. " +
    "Give lines the most time: angles between lines, right angles and the foot of a perpendicular. " +
    "Planes did not appear in 2025 or 2026, and in 2024 the plane questions were left out of the marks as outside the syllabus, so revise planes last.",
  cardBlurb:
    "Octants, direction cosines, angles between lines, foot of a perpendicular, and planes with their distances.",
  subtopicOrder: [
    "kcm-td-points",
    "kcm-td-lines",
    "kcm-td-planes",
  ],
};
