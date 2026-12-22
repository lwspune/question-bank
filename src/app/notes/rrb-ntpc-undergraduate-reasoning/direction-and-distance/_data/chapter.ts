import type { ChapterNote } from "@/app/notes/_types";

export const RRU_DIRECTION_AND_DISTANCE_CHAPTER: ChapterNote = {
  chapterName: "Direction and Distance",
  title: "Direction and Distance: RRB NTPC Undergraduate Reasoning",
  intro:
    "Direction and Distance has 32 questions in the RRB NTPC Undergraduate CBT 1 bank, and each of the 32 shifts asks exactly one of them in its Reasoning section (Q71 to Q100). " +
    "Twenty-nine are routes: a driver goes five to seven legs with quarter turns, and the question asks how far, and which way, to drive back to the start. " +
    "The other three place towns from statements such as 'Town B is to the east of Town A'. " +
    "None is HARD: 23 are MODERATE and 9 EASY. " +
    "At about 54 seconds a question the method never changes: draw the compass once, write the facing beside every leg, and add the legs going each way. " +
    "Marks slip on a turn taken from the wrong facing, and on naming the side the end point is on instead of the way back.",
  cardBlurb:
    "Left and right turns on a compass, five-leg routes settled by legs two and four, longer routes with mixed turns, and where one town lies from another.",
  subtopicOrder: ["rru-dd-start", "rru-dd-mixed"],
};
