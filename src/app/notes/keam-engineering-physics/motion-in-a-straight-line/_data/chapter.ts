import type { ChapterNote } from "@/app/notes/_types";

export const KEP_MS_CHAPTER: ChapterNote = {
  chapterName: "Motion in a Straight Line",
  title: "Motion in a Straight Line: KEAM Engineering Physics",
  intro:
    "Motion in a Straight Line has 31 past-year questions in KEAM Physics from 2024 to 2026: 9 in the Pharmacy papers and 22 in the Engineering papers. Of the Engineering ones, 21 are EASY and 1 MODERATE. " +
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
