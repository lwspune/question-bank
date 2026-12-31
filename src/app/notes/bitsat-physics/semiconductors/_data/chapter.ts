import type { ChapterNote } from "@/app/notes/_types";

export const BITP_SC_CHAPTER: ChapterNote = {
  chapterName: "Semiconductor Electronics",
  title: "Semiconductor Electronics: BITSAT Physics",
  intro:
    "Semiconductor Electronics has 10 past-year questions here: 5 EASY and 5 MODERATE. " +
    "Many show a circuit with ideal diodes or a set of logic gates to reduce. " +
    "A few are direct number work on the common emitter transistor. " +
    "Decide first whether each diode conducts, then the circuit is ordinary resistors.",
  cardBlurb:
    "Ideal diodes in circuits, logic gates, common emitter gain and energy bands.",
  subtopicOrder: [
    "bitp-sc-diodes-gates",
    "bitp-sc-bands",
  ],
};
