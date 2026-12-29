import type { ChapterNote } from "@/app/notes/_types";

export const KEP_MC_CHAPTER: ChapterNote = {
  chapterName: "Moving Charges and Magnetism",
  title: "Moving Charges and Magnetism: KEAM Engineering Physics",
  intro:
    "Moving Charges and Magnetism has 51 past-year questions in KEAM Physics from 2024 to 2026: 11 in the Pharmacy papers and 40 in the Engineering papers. Of the Engineering ones, 34 are EASY and 6 MODERATE. " +
    "The questions follow a clear order: what makes a magnetic field, how a charge moves in it, and what force or torque acts on a current. " +
    "The galvanometer with a shunt or a series resistance completes the list. " +
    "For the circular path, decide first what is equal: the speed, the momentum or the kinetic energy. " +
    "Many wrong options come from an angle measured to the plane of a coil and not to its normal.",
  cardBlurb:
    "Biot-Savart and Ampere's laws, fields of wires, loops and solenoids, circular paths and the cyclotron, forces between wires, torque on loops, and galvanometer conversion.",
  subtopicOrder: [
    "kep-mc-sources",
    "kep-mc-motion",
    "kep-mc-forces",
    "kep-mc-meter",
  ],
};
