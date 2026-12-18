import type { ChapterNote } from "@/app/notes/_types";

export const UP_CH_EC_CHAPTER: ChapterNote = {
  chapterName: "Electrochemistry",
  title: "Electrochemistry: UP Board Class 12 Chemistry",
  intro:
    "Electrochemistry has 76 questions in this bank, all from UP Board Class 12 Chemistry papers of 2023 to 2026, between 15 and 23 of them in each year. " +
    "Two kinds of numerical come every year: the emf of a cell, from two standard electrode potentials or through the Nernst equation, and conductivity with molar conductivity, often from a column of solution or a KCl cell. " +
    "Kohlrausch's law is the single most asked topic, stated with its uses and applied to acetic acid or a chloride. " +
    "Definitions of electrode potential, conductivity and molar conductivity, the change of conductivity with dilution, Gibbs energy of the Daniell cell, Faraday's laws, the lead storage battery and the fuel cell make up the rest. " +
    "Marks come from complete steps: write the formula first, keep the units through every line, take t in seconds, and give the reason as well as the result in every \"why\" question.",
  cardBlurb:
    "Electrode potential, the hydrogen electrode and emf, the Nernst equation with Gibbs energy and Kc, conductivity and molar conductivity with their change on dilution, Kohlrausch's law, Faraday's laws, the lead storage battery and the fuel cell.",
  subtopicOrder: [
    "upc-ec-galvanic",
    "upc-ec-nernst",
    "upc-ec-conductance",
    "upc-ec-electrolysis",
    "upc-ec-batteries",
    "upc-ec-fuel",
  ],
};
