import type { ChapterNote } from "@/app/notes/_types";

export const KEP_EI_CHAPTER: ChapterNote = {
  chapterName: "Electromagnetic Induction",
  title: "Electromagnetic Induction: KEAM Engineering Physics",
  intro:
    "Electromagnetic Induction has 17 past-year questions in KEAM Engineering Physics, from 2024 to 2026: 16 EASY and 1 MODERATE. " +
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
