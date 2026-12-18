import type { ChapterNote } from "@/app/notes/_types";

export const UP_PH_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: UP Board Class 12 Physics",
  intro:
    "Current Electricity has 90 questions in this bank, all from UP Board Class 12 Physics papers of 2023 to 2026, between 21 and 24 of them in each year, one of the biggest chapters in the paper. " +
    "Two pages carry most of it. Drift of electrons brings the derivations of I = neAv_d and of Ohm's law from drift velocity, the definitions of mobility, current density and conductivity, and the sums on a wire that is stretched or melted. " +
    "Kirchhoff's laws are stated nearly every year and used on a network in a figure, with the balance condition of the Wheatstone bridge, the metre bridge and the potentiometer. " +
    "Cells add the terminal voltage E − Ir and the emf of cells in parallel, and the rest is resistors in series and parallel, power and the kilowatt-hour. " +
    "Marks come from the steps: mark every branch current on the figure, write each loop equation in full, and give the unit with every answer.",
  cardBlurb:
    "Current and Ohm's law, drift velocity, mobility and resistivity, temperature dependence, electrical power, resistors in combination, cells and internal resistance, Kirchhoff's laws, the Wheatstone bridge and the potentiometer.",
  subtopicOrder: [
    "upp-ce-ohm",
    "upp-ce-drift",
    "upp-ce-temperature",
    "upp-ce-power",
    "upp-ce-combination",
    "upp-ce-cells",
    "upp-ce-kirchhoff",
  ],
};
