import type { ChapterNote } from "@/app/notes/_types";

export const BITP_ES_CHAPTER: ChapterNote = {
  chapterName: "Electrostatics",
  title: "Electrostatics: BITSAT Physics",
  intro:
    "Electrostatics has 8 past-year questions in BITSAT Physics: 4 EASY and 4 MODERATE. " +
    "Some ask you to balance a tiny charged particle against gravity or to find the field of a point charge as a vector. " +
    "The others are about dipole energy, capacitors with dielectrics and the potential of charged spheres and drops. " +
    "Most need one formula, so the marks depend on clean units and on knowing which quantity stays the same.",
  cardBlurb:
    "Charged particle balance, field of a point charge, dipole energy, dielectrics, drops and sphere potential.",
  subtopicOrder: [
    "bitp-es-field",
    "bitp-es-potential",
  ],
};
