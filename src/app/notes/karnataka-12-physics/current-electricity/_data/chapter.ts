import type { ChapterNote } from "@/app/notes/_types";

export const KA_PH_CE_CHAPTER: ChapterNote = {
  chapterName: "Current Electricity",
  title: "Current Electricity: Karnataka II PUC Physics",
  intro:
    "Current Electricity has 16 questions in this bank, all from Karnataka II PUC Physics papers of 2024 to 2026: four from 2024, four from 2025 and eight from the two 2026 papers (March and April). " +
    "Four are one-mark MCQs: whether current density is a vector and its unit, what resistivity depends on, and two on the balanced Wheatstone bridge. " +
    "Three are 2-mark or 3-mark answers on the limits of Ohm's law and on how heating changes the resistivity of copper and silicon, with a graph. " +
    "The other eight carry five marks each. The series combination of two cells was derived in 2024 and in both 2026 papers, and 2025 asked the balance condition of the Wheatstone bridge from Kirchhoff's rules. " +
    "The numerical part asked a drift velocity, a wire's resistance and current from its power, two cells in series and in parallel, and the galvanometer current in an unbalanced bridge. " +
    "Write every numerical as Given, Formula, Substitution with units and Answer with unit, and draw the labelled circuit for every derivation.",
  cardBlurb:
    "Current and the limits of Ohm's law, drift velocity, current density and resistivity, heating and resistivity, electric power, cells in series and in parallel, Kirchhoff's rules and the Wheatstone bridge.",
  subtopicOrder: [
    "kap-ce-ohm",
    "kap-ce-drift",
    "kap-ce-temperature",
    "kap-ce-power",
    "kap-ce-cells",
    "kap-ce-kirchhoff",
  ],
};
