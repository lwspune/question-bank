import type { ChapterNote } from "@/app/notes/_types";

export const KEM_SS_CHAPTER: ChapterNote = {
  chapterName: "Sequences and Series",
  title: "Sequences and Series: KEAM Engineering Maths",
  intro:
    "Sequences and Series has 66 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 48 EASY, 18 MODERATE and none HARD. " +
    "The geometric progression is the heart of it. The arithmetic mean appears beside the geometric mean, but a question on an arithmetic progression alone is rare in these papers. " +
    "The best habit is to divide. Two conditions on a geometric progression almost always lose the first term when one is divided by the other, and only the ratio is left. " +
    "When a product of terms is given, look for the middle term, because everything around it cancels. " +
    "Check at the end if a negative ratio is also possible, and see what the question says about positive or increasing terms.",
  cardBlurb:
    "Terms and common ratio of a geometric progression, products of terms, sums, telescoping series, arithmetic and geometric means and the AM and GM inequality.",
  subtopicOrder: [
    "kem-ss-terms",
    "kem-ss-products",
    "kem-ss-sums",
    "kem-ss-means",
  ],
};
