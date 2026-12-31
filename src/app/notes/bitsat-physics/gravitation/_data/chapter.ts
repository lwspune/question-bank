import type { ChapterNote } from "@/app/notes/_types";

export const BITP_GR_CHAPTER: ChapterNote = {
  chapterName: "Gravitation",
  title: "Gravitation: BITSAT Physics",
  intro:
    "Gravitation has 6 past-year questions in BITSAT Physics: 2 EASY and 4 MODERATE. " +
    "One page is about the pull of gravity itself, at a depth, near a hollow shell and during a long fall. " +
    "The other is about orbits, launch speeds and the force between two pieces of matter. " +
    "Over large distances use energy with minus GMm by r, because g does not stay constant.",
  cardBlurb:
    "Gravity at depth, shell theorem, fall from large heights, orbit energy, escape speed and force between masses.",
  subtopicOrder: [
    "bitp-gr-g",
    "bitp-gr-satellites",
  ],
};
