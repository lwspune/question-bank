import type { ChapterNote } from "@/app/notes/_types";

export const KEP_MS_CHAPTER: ChapterNote = {
  chapterName: "Motion in a Straight Line",
  title: "Motion in a Straight Line: KEAM Engineering Physics",
  intro:
    "Motion in a Straight Line has 22 past-year questions in KEAM Engineering Physics, from 2024 to 2026: 21 EASY and 1 MODERATE. " +
    "The largest group uses the equations of uniform acceleration, including free fall and a ball thrown upwards. " +
    "Graph questions are almost pure reading: a slope or an area names the quantity. " +
    "If the position is given as a function of time, differentiate it. Do not use the equations of uniform acceleration unless the acceleration is constant. " +
    "Ratios such as distances in equal times save a full calculation, so learn them well.",
  cardBlurb:
    "Slope and area of motion graphs, average speed, velocity from a position equation, uniform acceleration, free fall and vertical throws.",
  subtopicOrder: [
    "kep-ms-graphs",
    "kep-ms-average",
    "kep-ms-uniform",
  ],
};
