import type { ChapterNote } from "@/app/notes/_types";

export const KEP_AC_CHAPTER: ChapterNote = {
  chapterName: "Alternating Current",
  title: "Alternating Current: KEAM Engineering Physics",
  intro:
    "Alternating Current has 20 past-year questions in KEAM Physics from 2024 to 2026: 5 in the Pharmacy papers and 15 in the Engineering papers. Of the Engineering ones, 12 are EASY and 3 MODERATE. " +
    "The first habit to build is to ask whether a given value is a peak or an rms value. " +
    "A supply described only as 200 V means rms, while the number in front of the sine is the peak. " +
    "After that come the reactances, resonance in a series circuit, and the transformer. " +
    "In two past questions the stem did not say which value was wanted, and the official answer was the rms value.",
  cardBlurb:
    "Peak and rms values, reactance of inductors and capacitors, energy in a cycle, series LCR resonance, power factor, quality factor and transformers.",
  subtopicOrder: [
    "kep-ac-rms",
    "kep-ac-elements",
    "kep-ac-lcr",
  ],
};
