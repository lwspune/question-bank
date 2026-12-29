import type { ChapterNote } from "@/app/notes/_types";

export const KEP_TH_CHAPTER: ChapterNote = {
  chapterName: "Thermal Properties of Matter",
  title: "Thermal Properties of Matter: KEAM Engineering Physics",
  intro:
    "Thermal Properties of Matter has 22 past-year questions in KEAM Physics from 2024 to 2026: 4 in the Pharmacy papers and 18 in the Engineering papers. Of the Engineering ones, 16 are EASY and 2 MODERATE. " +
    "They fall into three parts: bodies that grow when heated, heat needed to warm or melt a substance, and heat that travels. " +
    "Conduction questions often change the size of a rod or join two rods, and the same rate of flow is the key. " +
    "Radiation questions need the temperature in kelvin, because the laws use the absolute temperature. " +
    "A few are pure facts, such as why a lake freezes from the top.",
  cardBlurb:
    "Linear and volume expansion, thermal stress, water at 4 °C, specific and latent heat, mixtures, conduction in rods, and Stefan's and Wien's laws.",
  subtopicOrder: [
    "kep-th-expansion",
    "kep-th-heat",
    "kep-th-transfer",
  ],
};
