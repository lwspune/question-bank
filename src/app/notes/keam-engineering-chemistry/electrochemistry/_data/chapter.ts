import type { ChapterNote } from "@/app/notes/_types";

export const KEC_EC_CHAPTER: ChapterNote = {
  chapterName: "Electrochemistry",
  title: "Electrochemistry: KEAM Engineering Chemistry",
  intro:
    "Electrochemistry has 31 past-year questions in KEAM Chemistry from 2024 to 2026: 9 in the Pharmacy papers and 22 in the Engineering papers. Of the Engineering ones, 17 are EASY and 5 MODERATE. " +
    "Three of the four MODERATE ones on numbers use the Nernst equation, so practise it until the sign of the log is automatic. " +
    "Faraday's laws need only one step: write the half reaction and count its electrons. " +
    "Conductance questions are one division, with care for the units. " +
    "The rest are facts about cells and batteries, such as the anode of a mercury cell.",
  cardBlurb:
    "Daniell cell, electrode potentials, Nernst equation, cell Gibbs energy, conductivity, cell constant, Kohlrausch's law, Faraday's laws, batteries and fuel cells.",
  subtopicOrder: [
    "kec-ec-cells",
    "kec-ec-conductance",
    "kec-ec-electrolysis",
  ],
};
