import type { ChapterNote } from "@/app/notes/_types";

export const KCC_EC_CHAPTER: ChapterNote = {
  chapterName: "Electrochemistry",
  title: "Electrochemistry: KCET Chemistry",
  intro:
    "Electrochemistry has 18 past-year questions in KCET Chemistry: 11 EASY, 6 MODERATE and 1 HARD. There are three or four in every year. " +
    "Seven are about conductance: cell constant, molar conductivity and Kohlrausch's law. Six are about cells: terminals, emf, Gibbs energy and the Nernst equation. Five are about electrolysis with Faraday's laws. " +
    "The sums need one number again and again, 96500 C for one mole of electrons. " +
    "Keep the unit cm with conductance and use the factor 1000. Most wrong options come from a lost power of ten.",
  cardBlurb:
    "Conductance, cell constant, molar conductivity, Kohlrausch's law, galvanic and fuel cells, emf, Nernst equation, Faraday's laws and brine.",
  subtopicOrder: [
    "kcc-ec-conductance",
    "kcc-ec-cells",
    "kcc-ec-electrolysis",
  ],
};
