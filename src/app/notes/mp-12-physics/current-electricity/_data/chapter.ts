import type { ChapterNote } from "@/app/notes/_types";

export const MP_PH_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: MP Board Class 12 Physics",
  intro:
    "Current Electricity has 24 questions in this bank, all from MP Board Class 12 Physics papers of 2023 to 2026, ten of them from 2023. " +
    "Eight are one-mark objective parts: the unit of current density, how heating changes the drift velocity, what specific resistance depends on, the instrument that measures current, the law behind Kirchhoff's first rule, Ohm's law as J = σE, and true-or-false lines on semiconductors and the potentiometer. " +
    "The other sixteen are written answers of 2 to 4 marks, and the cell is the steadiest topic: emf or internal resistance came in every year, and the relation V = ε − Ir was derived in both 2024 and 2026. " +
    "The Wheatstone bridge came in 2024 and 2025 with its labelled diagram, and short numericals ask the resistance of a rated bulb or of a reshaped wire. " +
    "Write every numerical as Given, Formula, Substitution with units and Answer with unit, and draw the labelled diagram whenever one is asked.",
  cardBlurb:
    "Current and Ohm's law, drift velocity and current density, resistance and resistivity, heating and resistivity, electric power, cells with emf and internal resistance, Kirchhoff's rules, the Wheatstone bridge and the potentiometer.",
  subtopicOrder: [
    "mpp-ce-ohm",
    "mpp-ce-drift",
    "mpp-ce-temperature",
    "mpp-ce-power",
    "mpp-ce-cells",
    "mpp-ce-kirchhoff",
    "mpp-ce-potentiometer",
  ],
};
