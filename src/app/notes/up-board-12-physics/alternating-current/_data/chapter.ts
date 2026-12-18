import type { ChapterNote } from "@/app/notes/_types";

export const UP_PH_AC_CHAPTER: ChapterNote = {
  chapterName: "Alternating Current",
  title: "Alternating Current: UP Board Class 12 Physics",
  intro:
    "Alternating Current has 61 questions in this bank, all from UP Board Class 12 Physics papers of 2023 to 2026, between 14 and 18 of them in each year. " +
    "The series LCR circuit carries the most: a circuit in a figure to be solved for current, impedance, power factor and meter readings, and the condition and frequency of resonance. " +
    "Power brings the wattless current and the power factor, and the transformer its principle, its losses and a turns-ratio sum. " +
    "The short questions test the basics: rms against peak, the phase in a pure inductor or capacitor, and the unit of √LC. " +
    "In every circuit sum, find X_L and X_C first, add voltages as phasors rather than as numbers, and say whether the values are peak or rms.",
  cardBlurb:
    "AC through a resistor, rms and peak values, inductive and capacitive reactance, the series LCR circuit and resonance, power and the power factor, wattless current, and the transformer.",
  subtopicOrder: [
    "upp-ac-resistor",
    "upp-ac-reactance",
    "upp-ac-lcr",
    "upp-ac-power",
    "upp-ac-transformer",
  ],
};
