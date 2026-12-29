import type { ChapterNote } from "@/app/notes/_types";

export const KCP_AC_CHAPTER: ChapterNote = {
  chapterName: "Alternating Current",
  title: "Alternating Current: KCET Physics",
  intro:
    "Alternating Current has 16 past-year questions in KCET Physics from 2022 to 2026: 10 EASY, 5 MODERATE and 1 HARD. " +
    "Resonance and the series circuit with a coil and a capacitor bring about half of them. " +
    "Most of the others are about rms values and transformers. " +
    "The numbers are chosen well: look for the 3-4-5 triangle. " +
    "Voltages in such a circuit add like arrows, not like plain numbers.",
  cardBlurb:
    "Rms values, phase and impedance, the series LCR circuit, resonance, LC oscillations, quality factor, and transformers.",
  subtopicOrder: [
    "kcp-ac-circuits",
    "kcp-ac-resonance",
  ],
};
