import type { ChapterNote } from "@/app/notes/_types";

export const KEP_TD_CHAPTER: ChapterNote = {
  chapterName: "Thermodynamics",
  title: "Thermodynamics: KEAM Engineering Physics",
  intro:
    "Thermodynamics has 35 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 29 in the Engineering papers. Of the Engineering ones, 25 are EASY and 4 MODERATE. " +
    "The Carnot engine is the favourite topic, and its questions repeat one formula with new temperatures. " +
    "Always change Celsius to kelvin before you use it. " +
    "The other questions ask what is zero in each process: the heat, the work, or the change of internal energy. " +
    "If you know these three zeros, you can reject most of the wrong statements without a calculation.",
  cardBlurb:
    "Zeroth law, state variables, internal energy, heat at constant volume and pressure, isothermal and adiabatic processes, and the efficiency of a Carnot engine.",
  subtopicOrder: [
    "kep-td-first",
    "kep-td-processes",
    "kep-td-carnot",
  ],
};
