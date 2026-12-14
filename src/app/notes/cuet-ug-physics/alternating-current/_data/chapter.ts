import type { ChapterNote } from "@/app/notes/_types";

export const CUET_PH_AC_CHAPTER: ChapterNote = {
  chapterName: "Alternating Current",
  title: "Alternating Current: CUET UG Physics",
  intro:
    "Alternating Current has 9 past-year questions in CUET UG Physics, from 2023 to 2026: 5 EASY and 4 MODERATE. " +
    "Two or three come every year. " +
    "Four ask how a pure inductor or capacitor behaves: which way the current's phase shifts, the current through an inductor, and what each does on DC. " +
    "Three are on the series LCR circuit: finding L from a DC and an AC reading, the capacitance for resonance, and graphs of reactance against frequency. " +
    "One each is on rms and average values and on power. " +
    "Most of the chapter comes down to two facts held firmly: in an inductor the current lags, and X_L grows with frequency while X_C falls.",
  cardBlurb:
    "Rms and average values, inductive and capacitive reactance and phase, the series LCR circuit and resonance, and power and power factor.",
  subtopicOrder: ["cuetp-ac-circuits"],
};
