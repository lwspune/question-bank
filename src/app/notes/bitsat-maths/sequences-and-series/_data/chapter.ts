import type { ChapterNote } from "@/app/notes/_types";

export const BITM_SQ_CHAPTER: ChapterNote = {
  chapterName: "Sequences and Series",
  title: "Sequences and Series: BITSAT Maths",
  intro:
    "Sequences and Series has 11 past-year questions in BITSAT Maths: 1 EASY and 10 MODERATE. " +
    "They cover arithmetic, geometric and harmonic progressions, sums of powers and the exponential series. " +
    "Most questions give two facts about the terms and ask for a third value. " +
    "Name the unknowns so that one equation disappears early. " +
    "A harmonic progression becomes easy once you take reciprocals.",
  cardBlurb:
    "AP, GP and HP, sums of powers of natural numbers, the exponential series and mixed progressions.",
  subtopicOrder: [
    "bitm-sq-apsum",
    "bitm-sq-gp",
  ],
};
