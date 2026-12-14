import type { ChapterNote } from "@/app/notes/_types";

export const CUET_PH_EI_CHAPTER: ChapterNote = {
  chapterName: "Electromagnetic Induction",
  title: "Electromagnetic Induction: CUET UG Physics",
  intro:
    "Electromagnetic Induction has 16 past-year questions in CUET UG Physics, from 2023 to 2026: 8 EASY, 7 MODERATE and 1 HARD. " +
    "2024 and 2025 asked five each. " +
    "Ten are on Faraday's and Lenz's laws: when an emf appears at all, how big it is for a coil that turns or a field that changes, which way the current flows, and the emf of a rod sliding on rails. " +
    "Six are on self and mutual inductance, mostly one-line uses of ε = L ΔI/Δt and NΦ = MI. " +
    "Read every question for what CHANGES: no change of flux, no emf, however strong the field.",
  cardBlurb:
    "Magnetic flux, Faraday's law and its numericals, Lenz's law and the direction of induced current, motional emf, and self and mutual inductance.",
  subtopicOrder: ["cuetp-ei-faraday", "cuetp-ei-inductance"],
};
