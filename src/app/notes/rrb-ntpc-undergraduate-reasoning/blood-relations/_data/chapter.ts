import type { ChapterNote } from "@/app/notes/_types";

export const RRU_BLOOD_RELATIONS_CHAPTER: ChapterNote = {
  chapterName: "Blood Relations",
  title: "Blood Relations: RRB NTPC Undergraduate Reasoning",
  intro:
    "Blood Relations has 64 questions in the RRB NTPC Undergraduate CBT 1 bank, and each of the 32 shifts asks exactly two of them in its Reasoning section (Q71 to Q100). " +
    "Fifty-two are coded chains, where symbols stand for mother, brother or wife, and every shift asks at least one; the other twelve are plain family statements. " +
    "None is HARD: 44 are MODERATE and 20 EASY. " +
    "At about 54 seconds a question the method never changes: write each link as a sentence, draw the family tree, and build the answer from the target back to the asker. " +
    "Marks slip on a link read backwards, on a gender guessed instead of fixed by another link, and on the words of an answer written in the wrong order.",
  cardBlurb:
    "Plain family statements, symbol chains decoded link by link, father's or mother's side, and in-law answers such as wife's brother.",
  subtopicOrder: ["rru-rbr-direct", "rru-rbr-coded", "rru-rbr-inlaw"],
};
