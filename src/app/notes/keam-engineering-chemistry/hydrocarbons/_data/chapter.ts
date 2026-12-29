import type { ChapterNote } from "@/app/notes/_types";

export const KEC_HC_CHAPTER: ChapterNote = {
  chapterName: "Hydrocarbons",
  title: "Hydrocarbons: KEAM Engineering Chemistry",
  intro:
    "Hydrocarbons has 40 past-year questions in KEAM Chemistry from 2024 to 2026: 21 in the Pharmacy papers and 19 in the Engineering papers. Of the Engineering ones, 12 are EASY and 7 MODERATE. " +
    "Kolbe's electrolysis and the splitting of alkenes are asked every year, and together they give eight questions. " +
    "For Kolbe, remember what forms at each electrode and that only symmetrical alkanes come out pure. " +
    "For ozonolysis, take away the two oxygen atoms and join the two carbons, and the alkene is found. " +
    "The remaining questions are single facts about catalysts, combustion, boiling points and aromatic rings.",
  cardBlurb:
    "Kolbe and Wurtz reactions, properties and combustion of alkanes, hydrogenation, Lindlar's catalyst, ozonolysis and permanganate cleavage, aromaticity and carcinogenic rings.",
  subtopicOrder: [
    "kec-hc-alkanes",
    "kec-hc-alkenes",
    "kec-hc-aromatic",
  ],
};
