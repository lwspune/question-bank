import type { ChapterNote } from "@/app/notes/_types";

export const KCP_NU_CHAPTER: ChapterNote = {
  chapterName: "Nuclei",
  title: "Nuclei: KCET Physics",
  intro:
    "Nuclei has 11 past-year questions in KCET Physics from 2022 to 2026: 5 EASY, 5 MODERATE and 1 HARD. " +
    "None came in 2026, but every year from 2022 to 2025 had at least two. " +
    "Two skills are enough for most of them: counting protons and neutrons, and turning mass or binding energy into MeV. " +
    "The law of decay adds a few questions with half-lives. " +
    "Keep the value 931.5 MeV for one atomic mass unit in your head.",
  cardBlurb:
    "Isotopes and their relatives, nuclear size and force, binding energy, fission, types of decay, and half-life.",
  subtopicOrder: [
    "kcp-nu-energy",
    "kcp-nu-decay",
  ],
};
