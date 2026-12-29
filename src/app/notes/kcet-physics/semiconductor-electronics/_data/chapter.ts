import type { ChapterNote } from "@/app/notes/_types";

export const KCP_SC_CHAPTER: ChapterNote = {
  chapterName: "Semiconductor Electronics",
  title: "Semiconductor Electronics: KCET Physics",
  intro:
    "Semiconductor Electronics has 16 past-year questions in KCET Physics from 2022 to 2026: 11 EASY and 5 MODERATE. " +
    "It gives three or more questions every year, and most need no calculation. " +
    "About half of them are about the diode: is it forward or reverse biased? " +
    "The others ask about energy bands, doping and logic gates. " +
    "The chapter is short, so it gives many marks for little time.",
  cardBlurb:
    "Energy bands and resistivity, n-type and p-type material, the p-n junction and its bias, diode circuits, rectifiers, and logic gates.",
  subtopicOrder: [
    "kcp-sc-materials",
    "kcp-sc-devices",
  ],
};
