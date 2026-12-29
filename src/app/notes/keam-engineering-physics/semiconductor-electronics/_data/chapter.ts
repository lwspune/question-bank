import type { ChapterNote } from "@/app/notes/_types";

export const KEP_SC_CHAPTER: ChapterNote = {
  chapterName: "Semiconductor Electronics",
  title: "Semiconductor Electronics: KEAM Engineering Physics",
  intro:
    "Semiconductor Electronics has 38 past-year questions in KEAM Engineering Physics, from 2024 to 2026: 30 EASY and 8 MODERATE. " +
    "Most questions test statements, not calculations, so exact words matter in this chapter. " +
    "Three groups cover it: energy bands and doping, the junction with its two kinds of bias, and rectifiers with filters. " +
    "A clear picture of the junction answers a whole group at once: which way the battery pushes, and what this does to the barrier. " +
    "The few circuits with ideal diodes are solved by asking of each diode whether it conducts.",
  cardBlurb:
    "Energy bands, intrinsic and doped semiconductors, depletion layer, forward and reverse bias, diode circuits, half and full wave rectifiers, and capacitor filters.",
  subtopicOrder: [
    "kep-sc-bands",
    "kep-sc-junction",
    "kep-sc-rectifier",
  ],
};
