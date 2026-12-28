import type { ChapterNote } from "@/app/notes/_types";

export const KEM_SE_CHAPTER: ChapterNote = {
  chapterName: "Sets",
  title: "Sets: KEAM Engineering Maths",
  intro:
    "Sets has 14 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 10 EASY, 4 MODERATE and none HARD. " +
    "Nearly all of them are counting questions, and a Venn diagram solves most without a formula. " +
    "Fill the diagram from the inside: the common part first, then the parts that belong to one set only. " +
    "Read the words with care, because exactly one, at least one, only and not both are four different regions. " +
    "In subset questions, decide for each element whether it is forced in, forced out or free. Only the free elements are counted.",
  cardBlurb:
    "Counting with two and three sets, multiples, subsets with conditions, listing elements and Cartesian products.",
  subtopicOrder: [
    "kem-se-counting",
    "kem-se-elements",
  ],
};
