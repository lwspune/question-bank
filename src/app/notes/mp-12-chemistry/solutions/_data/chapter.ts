import type { ChapterNote } from "@/app/notes/_types";

export const MP_CH_SO_CHAPTER: ChapterNote = {
  chapterName: "Solutions",
  title: "Solutions: MP Board Class 12 Chemistry",
  intro:
    "Solutions has 21 questions in this bank, all from MP Board Class 12 Chemistry papers of 2023 to 2026. " +
    "Eleven are one-mark objective parts: four MCQs, four fill in the blanks, a true or false and two one-line answers, each wanting one exact word or fact such as molarity, colligative, Henry's law or osmotic pressure. " +
    "The other ten are written questions, each printed with its OR. In 2024 and 2025 the 4-mark question asked you to define a colligative property and derive from it the formula for the molar mass of the solute; in 2026 it asked a mole fraction and a molality, with Henry's law as the OR. The 2023 paper set a 2-mark definition (mole fraction, or a solution) and a 3-mark numerical (a molar mass from the lowering of vapour pressure, or the boiling point of a glucose solution). " +
    "In a derivation, write one step a line and say where the solution has to be dilute. In a numerical, write the formula, put in the values with units and end with the unit.",
  cardBlurb:
    "What a solution is, molarity, molality and mole fraction, Henry's law, Raoult's law and vapour pressure, ideal and non-ideal solutions, the colligative properties with their molar-mass formulas, and the van't Hoff factor.",
  subtopicOrder: [
    "mpc-so-types",
    "mpc-so-concentration",
    "mpc-so-solubility",
    "mpc-so-pressure",
    "mpc-so-ideal",
    "mpc-so-colligative",
    "mpc-so-abnormal",
  ],
};
