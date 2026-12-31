import type { ChapterNote } from "@/app/notes/_types";

export const BITC_CT_CHAPTER: ChapterNote = {
  chapterName: "Chemical Thermodynamics",
  title: "Chemical Thermodynamics: BITSAT Chemistry",
  intro:
    "Chemical Thermodynamics has 10 past-year questions in BITSAT Chemistry: 4 EASY and 6 MODERATE. " +
    "One group is about enthalpy, entropy and Gibbs energy: bond energies, the temperature of equilibrium and how K changes with temperature. " +
    "The other group is about the first law: work in cyclic processes, free expansion and the gap between ΔH and ΔU. " +
    "Watch the signs and keep joules and kilojoules apart.",
  cardBlurb:
    "Bond energies, Gibbs energy and temperature, work in cycles, free expansion, and the relation between ΔH and ΔU.",
  subtopicOrder: [
    "bitc-ct-energy",
    "bitc-ct-firstlaw",
  ],
};
