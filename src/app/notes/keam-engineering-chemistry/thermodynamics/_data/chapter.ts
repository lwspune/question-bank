import type { ChapterNote } from "@/app/notes/_types";

export const KEC_CT_CHAPTER: ChapterNote = {
  chapterName: "Chemical Thermodynamics",
  title: "Chemical Thermodynamics: KEAM Engineering Chemistry",
  intro:
    "Chemical Thermodynamics has 48 past-year questions in KEAM Chemistry from 2024 to 2026: 17 in the Pharmacy papers and 31 in the Engineering papers. Of the Engineering ones, 18 are EASY and 13 MODERATE. " +
    "Most are short calculations with one formula, and the sign is where they are lost. " +
    "Fix one habit: heat taken in by the system is positive, and work done by the system is negative. " +
    "Keep kilojoule and joule apart, because entropy is given in joule and enthalpy in kilojoule. " +
    "The sign of the entropy change is asked in words every year.",
  cardBlurb:
    "Systems and processes, first law, enthalpy against internal energy, enthalpies of formation and combustion, Hess's law, bond and phase enthalpies, entropy and Gibbs energy.",
  subtopicOrder: [
    "kec-ct-first",
    "kec-ct-hess",
    "kec-ct-gibbs",
  ],
};
