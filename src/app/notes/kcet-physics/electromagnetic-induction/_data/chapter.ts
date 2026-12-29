import type { ChapterNote } from "@/app/notes/_types";

export const KCP_EI_CHAPTER: ChapterNote = {
  chapterName: "Electromagnetic Induction",
  title: "Electromagnetic Induction: KCET Physics",
  intro:
    "Electromagnetic Induction has 13 past-year questions in KCET Physics from 2022 to 2026: 9 EASY and 4 MODERATE. " +
    "The MODERATE ones all come with a figure or a graph. " +
    "One idea stands behind the whole chapter: an emf appears only while the flux changes. " +
    "Lenz's law then gives the direction. " +
    "Check for the word \"per second\" in your mind each time: how much flux, in how much time.",
  cardBlurb:
    "Magnetic flux, Faraday's and Lenz's laws, the emf of a moving rod or loop, and self and mutual inductance.",
  subtopicOrder: [
    "kcp-ei-flux",
    "kcp-ei-motional",
  ],
};
