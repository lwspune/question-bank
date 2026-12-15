import type { ChapterNote } from "@/app/notes/_types";

export const UCEED_VS_PA_CHAPTER: ChapterNote = {
  chapterName: "Puzzles and Assembly",
  title: "Puzzles and Assembly: UCEED",
  intro:
    "Puzzles and Assembly has 56 past-year questions in UCEED Part A, from 2015 to 2026, 28 of them HARD and 28 MODERATE. " +
    "They give you pieces (tangram shapes, jigsaw parts, strips with parts of digits, solid blocks, tiles) and ask what they make, which piece fits, or how many fit. " +
    "Two checks clear most options before any fitting: the areas or volumes must add up, and every edge must meet a matching edge. Do those first, then fit only what is left.",
  cardBlurb:
    "Tangrams and jigsaws, digits and pictures from pieces, transparent overlaps, solid blocks, joining solids, seamless tiling and packing counts.",
  subtopicOrder: ["ucv-pa-assembly", "ucv-pa-figures", "ucv-pa-solids", "ucv-pa-tiling"],
};
