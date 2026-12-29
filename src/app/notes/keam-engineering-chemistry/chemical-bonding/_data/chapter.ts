import type { ChapterNote } from "@/app/notes/_types";

export const KEC_CB_CHAPTER: ChapterNote = {
  chapterName: "Chemical Bonding and Molecular Structure",
  title: "Chemical Bonding and Molecular Structure: KEAM Engineering Chemistry",
  intro:
    "Chemical Bonding and Molecular Structure has 48 past-year questions in KEAM Chemistry from 2024 to 2026: 17 in the Pharmacy papers and 31 in the Engineering papers. Of the Engineering ones, 25 are EASY and 6 MODERATE. " +
    "Shapes from electron pairs and dipole moments give half of them. " +
    "For these, count the bonding pairs and lone pairs around the central atom first; the shape, the angle and the polarity all follow from that count. " +
    "The MODERATE ones often ask you to order bond lengths, bond enthalpies or dipole moments, so a few values must be remembered.",
  cardBlurb:
    "Lewis structures, octet exceptions, resonance, sigma and pi bonds, bond length and enthalpy, VSEPR shapes, dipole moment, molecular orbitals and hydrogen bonding.",
  subtopicOrder: [
    "kec-cb-lewis",
    "kec-cb-shape",
    "kec-cb-mo",
  ],
};
