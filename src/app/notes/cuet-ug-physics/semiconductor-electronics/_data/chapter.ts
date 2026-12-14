import type { ChapterNote } from "@/app/notes/_types";

export const CUET_PH_SE_CHAPTER: ChapterNote = {
  chapterName: "Semiconductor Electronics: Materials, Devices and Simple Circuits",
  title: "Semiconductor Electronics: CUET UG Physics",
  intro:
    "Semiconductor Electronics has 14 past-year questions in CUET UG Physics, from 2023 to 2026: 12 EASY, 1 MODERATE and 1 HARD. " +
    "Three or four come every year, and almost all are quick recall. " +
    "Five are about the materials: band gaps, which dopant makes n-type or p-type, where the donor level sits, and carrier concentrations after doping. " +
    "Nine are about devices: the p-n junction under forward and reverse bias, rectifier output frequency, special diodes by their graphs, and (in 2023) the transistor and logic gates. " +
    "Two pairs decide most answers: pentavalent gives n-type and trivalent p-type; forward bias narrows the depletion layer and reverse bias widens it.",
  cardBlurb:
    "Energy bands, intrinsic and extrinsic semiconductors, carrier concentrations, the p-n junction, rectifiers, Zener, photodiode, LED and solar cell, transistors and logic gates.",
  subtopicOrder: ["cuetp-se-materials", "cuetp-se-devices"],
};
