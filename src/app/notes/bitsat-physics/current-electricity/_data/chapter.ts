import type { ChapterNote } from "@/app/notes/_types";

export const BITP_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: BITSAT Physics",
  intro:
    "Current Electricity has 7 past-year questions in BITSAT Physics: 5 EASY and 2 MODERATE. " +
    "Most of them come with a circuit, so the first job is to see which points are joined and which resistors carry no current. " +
    "Cells, junction rule, power and the potentiometer make up the circuit page. " +
    "A shorter page deals with how resistance and resistivity change with shape and temperature.",
  cardBlurb:
    "Wheatstone bridge, cells and junction rule, power, potentiometer, resistance and resistivity.",
  subtopicOrder: [
    "bitp-ce-circuits",
    "bitp-ce-resistance",
  ],
};
