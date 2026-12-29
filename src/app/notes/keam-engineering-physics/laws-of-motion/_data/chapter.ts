import type { ChapterNote } from "@/app/notes/_types";

export const KEP_LM_CHAPTER: ChapterNote = {
  chapterName: "Laws of Motion",
  title: "Laws of Motion: KEAM Engineering Physics",
  intro:
    "Laws of Motion has 51 past-year questions in KEAM Physics from 2024 to 2026: 13 in the Pharmacy papers and 38 in the Engineering papers. Of the Engineering ones, 34 are EASY and 4 MODERATE. " +
    "Impulse and momentum questions come again and again: a ball that bounces back, a gun that fires bullets, a catch that takes longer. " +
    "The other questions need a free-body diagram. Draw every force on the body, choose a direction, and write net force equals mass times acceleration. " +
    "Lifts and ropes use the same equation with the weight and one other force. " +
    "Friction adds one more fact: its greatest value is the coefficient multiplied by the normal force.",
  cardBlurb:
    "Newton's laws, balanced forces, impulse, bouncing balls and machine guns, lifts and ropes, friction, and the greatest speed on a level curve.",
  subtopicOrder: [
    "kep-lm-newton",
    "kep-lm-impulse",
    "kep-lm-lifts",
    "kep-lm-friction",
  ],
};
