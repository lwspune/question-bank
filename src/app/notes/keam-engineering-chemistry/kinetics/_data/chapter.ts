import type { ChapterNote } from "@/app/notes/_types";

export const KEC_CK_CHAPTER: ChapterNote = {
  chapterName: "Chemical Kinetics",
  title: "Chemical Kinetics: KEAM Engineering Chemistry",
  intro:
    "Chemical Kinetics has 50 past-year questions in KEAM Chemistry from 2024 to 2026: 17 in the Pharmacy papers and 33 in the Engineering papers. Of the Engineering ones, 24 are EASY, 8 MODERATE and 1 HARD. " +
    "First order reactions give the largest group, and their half-life formula appears every year with almost the same numbers. " +
    "The powers of two help: 75% complete is two half-lives, and one sixteenth left is four. " +
    "The order of a reaction is asked in many forms, from units to tables of initial rates. " +
    "Activation energy from two temperatures completes the list.",
  cardBlurb:
    "Average rate, order and rate law, initial rates, zero order, first order half-life and time, pressure change, Arrhenius equation, activation energy and catalysts.",
  subtopicOrder: [
    "kec-ck-order",
    "kec-ck-first",
    "kec-ck-arrhenius",
  ],
};
