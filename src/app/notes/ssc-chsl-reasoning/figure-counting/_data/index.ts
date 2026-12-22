import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RFC_TRIANGLES_NOTE } from "./triangles";
import { CHSL_RFC_RECTANGLES_NOTE } from "./rectangles";

export { CHSL_FIGURE_COUNTING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/figure-counting/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rfc-` here and `chslrfc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/figure-counting.ts). Order matches `subtopicOrder`.
 */
export const CHSL_FIGURE_COUNTING_NOTES: Record<string, SubtopicNote> = {
  "chsl-rfc-triangles": CHSL_RFC_TRIANGLES_NOTE,
  "chsl-rfc-rectangles": CHSL_RFC_RECTANGLES_NOTE,
};

export const CHSL_FIGURE_COUNTING_SLUGS = Object.keys(CHSL_FIGURE_COUNTING_NOTES);
