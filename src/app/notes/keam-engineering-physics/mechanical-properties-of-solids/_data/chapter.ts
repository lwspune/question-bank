import type { ChapterNote } from "@/app/notes/_types";

export const KEP_SO_CHAPTER: ChapterNote = {
  chapterName: "Mechanical Properties of Solids",
  title: "Mechanical Properties of Solids: KEAM Engineering Physics",
  intro:
    "Mechanical Properties of Solids has 13 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 7 in the Engineering papers. The Engineering ones are all EASY. " +
    "The main tool is one ratio, stress divided by strain, used for a wire that is pulled. " +
    "Numbers with powers of ten cause more mistakes than the physics does, so change every area and length to SI units first. " +
    "A few questions need no calculation: the shape of the stress-strain curve, and which common material is the stiffest.",
  cardBlurb:
    "Stress, strain and Young's modulus of wires, comparing two wires, the stress-strain curve, bulk modulus, and energy stored in a stretched wire.",
  subtopicOrder: [
    "kep-so-young",
    "kep-so-bulk",
  ],
};
