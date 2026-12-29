import type { ChapterNote } from "@/app/notes/_types";

export const KEP_EI_CHAPTER: ChapterNote = {
  chapterName: "Electromagnetic Induction",
  title: "Electromagnetic Induction: KEAM Engineering Physics",
  intro:
    "Electromagnetic Induction has 20 past-year questions in KEAM Physics from 2024 to 2026: 3 in the Pharmacy papers and 17 in the Engineering papers. Of the Engineering ones, 16 are EASY and 1 MODERATE. " +
    "Every question starts from one idea: a changing magnetic flux makes an emf. " +
    "The flux can change because the field, the area or the angle changes. " +
    "The larger share is about self-inductance, where you need the emf for a changing current, the flux for a steady current, or the stored energy. " +
    "The numbers are friendly, so the marks depend on units such as millihenry and square centimetres.",
  cardBlurb:
    "Magnetic flux, Faraday's and Lenz's laws, emf in a moving rod, eddy currents, self and mutual inductance, and energy stored in an inductor.",
  subtopicOrder: [
    "kep-ei-flux",
    "kep-ei-inductance",
  ],
};
