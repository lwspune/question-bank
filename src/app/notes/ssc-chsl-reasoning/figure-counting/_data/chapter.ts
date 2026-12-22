import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_FIGURE_COUNTING_CHAPTER: ChapterNote = {
  chapterName: "Figure Counting",
  title: "Figure Counting: SSC CHSL Reasoning",
  intro:
    "Figure Counting has 20 questions in the SSC CHSL Tier I bank, 11 from the 2025 shifts and 9 from the 2024 shifts: 3 EASY, 15 MODERATE and 2 HARD. " +
    "Fifteen ask how many triangles a drawing holds, four ask for rectangles and one for quadrilaterals. " +
    "In 13 of the 20 the four options are back-to-back numbers, so a rough guess rarely lands, and a wrong answer costs half a mark. " +
    "Tier I gives about 36 seconds a question, so each card teaches a counting order that is quick and cannot skip a shape: put a letter on every point, use a formula wherever lines fan out or form a grid, list the rest corner by corner, and check the places where two parts of a drawing meet.",
  cardBlurb:
    "Triangles in fans, crossing lines and joined figures, and rectangles and quadrilaterals in grids and overlapping shapes.",
  subtopicOrder: ["chsl-rfc-triangles", "chsl-rfc-rectangles"],
};
