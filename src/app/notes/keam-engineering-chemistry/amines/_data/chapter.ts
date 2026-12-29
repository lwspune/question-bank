import type { ChapterNote } from "@/app/notes/_types";

export const KEC_AM_CHAPTER: ChapterNote = {
  chapterName: "Amines",
  title: "Amines: KEAM Engineering Chemistry",
  intro:
    "Amines has 44 past-year questions in KEAM Chemistry from 2024 to 2026: 20 in the Pharmacy papers and 24 in the Engineering papers. Of the Engineering ones, 13 are EASY and 11 MODERATE. " +
    "The order of basic strength is asked eight times, so it is worth a third of the chapter. " +
    "Remember two facts for it: in water dimethylamine is above methylamine and trimethylamine, and an amine with nitrogen on a benzene ring is always far weaker. " +
    "The carbylamine and Hinsberg tests give six more questions, all of them EASY. " +
    "The rest are about making amines from nitriles and about diazonium salts.",
  cardBlurb:
    "Names, uses and boiling points of amines, preparation from nitriles, basic strength in water, carbylamine and Hinsberg tests, acetylation and diazonium salts.",
  subtopicOrder: [
    "kec-am-prepare",
    "kec-am-basic",
    "kec-am-react",
  ],
};
