import type { ChapterNote } from "@/app/notes/_types";

export const KEP_NU_CHAPTER: ChapterNote = {
  chapterName: "Nuclei",
  title: "Nuclei: KEAM Engineering Physics",
  intro:
    "Nuclei has 39 past-year questions in KEAM Physics from 2024 to 2026: 11 in the Pharmacy papers and 28 in the Engineering papers. Of the Engineering ones, 25 are EASY and 3 MODERATE. " +
    "Half-life is the most asked idea, and nearly every such question is a power of two. " +
    "So first write the fraction that is left as a power of one half, and only then think about time. " +
    "The other questions balance nuclear reactions, count neutrons, or turn mass into energy. " +
    "Watch the words left and decayed, because the options always contain both values.",
  cardBlurb:
    "Isotones and nuclear size, nuclear density, binding energy, alpha, beta and gamma decay, fission and fusion, half-life, mean life and the decay law.",
  subtopicOrder: [
    "kep-nu-nucleus",
    "kep-nu-reactions",
    "kep-nu-halflife",
  ],
};
