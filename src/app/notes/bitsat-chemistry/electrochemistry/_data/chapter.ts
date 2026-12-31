import type { ChapterNote } from "@/app/notes/_types";

export const BITC_EC_CHAPTER: ChapterNote = {
  chapterName: "Electrochemistry",
  title: "Electrochemistry: BITSAT Chemistry",
  intro:
    "Electrochemistry has 6 past-year questions in BITSAT Chemistry: 2 EASY and 4 MODERATE. " +
    "One group is about cells: the equilibrium constant from a standard cell potential and whether a redox pair reacts at all. " +
    "The other group is about electrolysis: how long a current must flow, how much water or metal forms and what the pH becomes. " +
    "Change charge into moles of electrons first.",
  cardBlurb:
    "Nernst equation, equilibrium constant, feasibility of redox reactions, Faraday's laws and pH after electrolysis.",
  subtopicOrder: [
    "bitc-ec-cells",
    "bitc-ec-electrolysis",
  ],
};
