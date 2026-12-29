import type { ChapterNote } from "@/app/notes/_types";

export const KCC_SN_CHAPTER: ChapterNote = {
  chapterName: "Solutions",
  title: "Solutions: KCET Chemistry",
  intro:
    "Solutions has 20 past-year questions in KCET Chemistry, more than any other chapter: 13 EASY, 6 MODERATE and 1 HARD. " +
    "Eight are about concentration, gases in liquids and mixtures that do not follow Raoult's law. " +
    "The other twelve are about colligative properties: vapour pressure, boiling and freezing points, osmosis and the van 't Hoff factor. " +
    "In every sum, turn the mass of solute into moles first. " +
    "Then look at the solute. If it splits into ions, or joins in pairs, multiply by the van 't Hoff factor. Most of the numbers divide easily.",
  cardBlurb:
    "Mole fraction, Henry's law, Raoult's law and deviations, relative lowering, boiling and freezing points, osmosis and the van 't Hoff factor.",
  subtopicOrder: [
    "kcc-sn-mixtures",
    "kcc-sn-vapour",
    "kcc-sn-osmosis",
  ],
};
