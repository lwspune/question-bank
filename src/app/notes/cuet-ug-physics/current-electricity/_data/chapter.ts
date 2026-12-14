import type { ChapterNote } from "@/app/notes/_types";

export const CUET_PH_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: CUET UG Physics",
  intro:
    "Current Electricity has 25 past-year questions in CUET UG Physics, from 2023 to 2026: 15 EASY and 10 MODERATE. " +
    "Each year's paper asked it five to seven times, more than any other Physics chapter. " +
    "Most questions are one or two lines of working: a terminal voltage, a stretched wire, a balanced bridge. " +
    "The rest test meaning, through match-the-list and pick-the-correct-statements items about drift, resistivity and emf. " +
    "Since a wrong answer costs a mark, the slips that matter are small ones: the area of a wire scaled by the radius instead of its square, internal resistance left out, or a temperature in °C used where kelvin was given.",
  cardBlurb:
    "Drift velocity, resistivity and temperature, resistors in series and parallel with electrical power, cells and their combinations, and Kirchhoff's rules with the Wheatstone bridge.",
  subtopicOrder: ["cuetp-ce-drift", "cuetp-ce-combinations", "cuetp-ce-cells", "cuetp-ce-kirchhoff"],
};
