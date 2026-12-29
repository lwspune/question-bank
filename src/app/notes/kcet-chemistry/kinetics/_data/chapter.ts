import type { ChapterNote } from "@/app/notes/_types";

export const KCC_CK_CHAPTER: ChapterNote = {
  chapterName: "Chemical Kinetics",
  title: "Chemical Kinetics: KCET Chemistry",
  intro:
    "Chemical Kinetics has 18 past-year questions in KCET Chemistry: 10 EASY and 8 MODERATE, spread evenly over the five years. " +
    "Eight are about activation energy: the Arrhenius equation, energy profiles and catalysts. Six use half-life or a first order reaction. Four are about rate, order and the unit of the rate constant. " +
    "The unit of the rate constant often tells you the order, so read it before you begin. " +
    "For first order, count half-lives where you can. A fall to one quarter is two half-lives and a fall to one sixteenth is four, with no logarithm needed.",
  cardBlurb:
    "Rate and stoichiometry, order from units, first order reactions, half-life and order, Arrhenius equation, energy profiles and catalysts.",
  subtopicOrder: [
    "kcc-ck-rate",
    "kcc-ck-first",
    "kcc-ck-activation",
  ],
};
