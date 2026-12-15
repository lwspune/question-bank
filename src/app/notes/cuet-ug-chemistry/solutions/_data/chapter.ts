import type { ChapterNote } from "@/app/notes/_types";

export const CUET_CH_SO_CHAPTER: ChapterNote = {
  chapterName: "Solutions",
  title: "Solutions: CUET UG Chemistry",
  intro:
    "Solutions has 19 past-year questions in CUET UG Chemistry, from 2023 to 2026: 15 EASY and 4 MODERATE, with four or five every year. " +
    "Ten are on what a solution holds: its type, its concentration as molarity or molality, how pressure and temperature change solubility, Raoult's law and the solutions that deviate from it. " +
    "Nine are on the colligative properties: osmosis and osmotic pressure, the rise in boiling point, and the van't Hoff factor for solutes that split into ions or join together. " +
    "Most are one-step recalls or one-line sums; the marks go to reading the unit and the particle count correctly.",
  cardBlurb:
    "Types of solution, molarity and molality, Henry's law, Raoult's law and deviations, osmotic pressure, boiling and freezing points, and the van't Hoff factor.",
  subtopicOrder: ["cuetc-so-mixtures", "cuetc-so-colligative"],
};
