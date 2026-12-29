import type { ChapterNote } from "@/app/notes/_types";

export const KCC_CT_CHAPTER: ChapterNote = {
  chapterName: "Chemical Thermodynamics",
  title: "Chemical Thermodynamics: KCET Chemistry",
  intro:
    "Chemical Thermodynamics has 9 past-year questions in KCET Chemistry: 5 EASY and 4 MODERATE. Six of them are from 2025 and 2026. " +
    "Many are statement questions, so you need the exact meaning of state function, adiabatic, free expansion and enthalpy of solution. " +
    "The sums are short: one with the first law, one with a logarithm, and two that add or subtract enthalpies. " +
    "Fix the sign rule before anything else. In chemistry, work done on the system is positive and work done by the system is negative. " +
    "A wrong sign is the commonest reason for a wrong answer here.",
  cardBlurb:
    "First law, state functions, work in isothermal and free expansion, enthalpy of solution, Hess's law, enthalpy and internal energy, entropy.",
  subtopicOrder: [
    "kcc-ct-firstlaw",
    "kcc-ct-enthalpy",
  ],
};
