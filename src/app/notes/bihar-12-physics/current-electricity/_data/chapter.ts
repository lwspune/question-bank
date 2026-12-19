import type { ChapterNote } from "@/app/notes/_types";

export const BH_PH_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: Bihar Board Class 12 Physics",
  intro:
    "Current Electricity has 36 questions in this bank, all from Bihar Board Class 12 Physics papers of 2022 and 2024 to 2026, with ten or eleven in each of 2025 and 2026. " +
    "Three in four are one-mark MCQs. The biggest share is on drift of electrons and resistivity: current density, mobility, J = σE, R = ρl/A, how drift velocity changes with voltage and length, and the colour code of carbon resistors, which Bihar asks almost every year. " +
    "Power and energy come next (V²/R, the kilowatt-hour, the resistances of two rated bulbs), then resistors in series and parallel and Ohm's law. " +
    "The written answers are Joule heating, parallel grouping, Kirchhoff's laws with the Wheatstone bridge, temperature effects with reasons, and the potentiometer, which this paper still asks though the present NCERT book has dropped it.",
  cardBlurb:
    "Current and Ohm's law, drift velocity, current density and resistivity, the colour code, temperature effects, power and energy, resistor combinations, cells, Kirchhoff's laws and the potentiometer.",
  subtopicOrder: [
    "bhp-ce-ohm",
    "bhp-ce-drift",
    "bhp-ce-temperature",
    "bhp-ce-power",
    "bhp-ce-combination",
    "bhp-ce-cells",
    "bhp-ce-kirchhoff",
    "bhp-ce-potentiometer",
  ],
};
