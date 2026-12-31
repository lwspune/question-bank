import type { ChapterNote } from "@/app/notes/_types";

export const BITP_TD_CHAPTER: ChapterNote = {
  chapterName: "Thermodynamics",
  title: "Thermodynamics: BITSAT Physics",
  intro:
    "Thermodynamics has 7 past-year questions in BITSAT Physics: 1 EASY and 6 MODERATE. " +
    "The first law links heat, work and internal energy, often read from a pressure against volume graph. " +
    "Special processes ask for γ or the molar heat capacity from a relation between p, V and T. " +
    "Carnot engine questions need the two temperatures in kelvin and one efficiency formula.",
  cardBlurb:
    "First law, work and heat on p-V diagrams, adiabatic and polytropic processes, Carnot engine.",
  subtopicOrder: [
    "bitp-td-first-law",
    "bitp-td-carnot",
  ],
};
