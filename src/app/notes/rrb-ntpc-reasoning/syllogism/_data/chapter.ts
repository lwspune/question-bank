import type { ChapterNote } from "@/app/notes/_types";

export const RRB_SYLLOGISM_CHAPTER: ChapterNote = {
  chapterName: "Syllogism",
  title: "Syllogism: RRB NTPC Reasoning",
  intro:
    "Syllogism has 48 questions in the RRB NTPC Graduate CBT 1 bank, two from each of its 24 shifts: 44 EASY and 4 MODERATE. " +
    "Every one gives three statements about groups and two conclusions, and asks which conclusions must follow if the statements are taken as true. " +
    "The four options never change (only I, only II, both, neither), and Neither is the key in 22 of them. " +
    "With about 54 seconds a question and a third of a mark lost on a wrong answer, the sure method is a quick circle sketch: join the statements through the group they share, and reject any conclusion you can break with one picture.",
  cardBlurb:
    "Three-statement syllogisms: chains of All and Some, and chains with a No statement.",
  subtopicOrder: ["rrb-rsy-allsome", "rrb-rsy-negative"],
};
