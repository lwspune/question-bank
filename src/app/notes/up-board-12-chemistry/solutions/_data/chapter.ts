import type { ChapterNote } from "@/app/notes/_types";

export const UP_CH_SO_CHAPTER: ChapterNote = {
  chapterName: "Solutions",
  title: "Solutions: UP Board Class 12 Chemistry",
  intro:
    "Solutions has 109 questions in this bank, all from UP Board Class 12 papers of 2023 to 2026. " +
    "Between 23 and 29 come from each year's papers, and nearly half are on colligative properties. " +
    "Every year the board sets a molar mass from a colligative property (the lowering of vapour pressure, the boiling or freezing point, or a protein's osmotic pressure), a mole fraction or a molality from a mass percentage, and definitions such as molality, osmotic pressure, Raoult's law and Henry's law. " +
    "Twenty-five are one-mark MCQs, two of them assertion-reason items in 2026. " +
    "Marks go to the steps: write the formula, substitute with units (temperature in kelvin, volume in litres, mass of solvent in kilograms) and end with the answer and its unit. In a reason, name the colligative property and say which way the vapour pressure moves.",
  cardBlurb:
    "Types of solution, the units of concentration, Henry's law, Raoult's law, ideal and non-ideal solutions, the four colligative properties with molar mass, and the van't Hoff factor for electrolytes.",
  subtopicOrder: [
    "upc-so-types",
    "upc-so-concentration",
    "upc-so-solubility",
    "upc-so-vapour",
    "upc-so-ideal",
    "upc-so-colligative",
    "upc-so-abnormal",
  ],
};
