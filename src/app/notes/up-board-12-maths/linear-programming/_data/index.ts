import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_LP_INEQUALITIES_NOTE } from "./inequalities";
import { UP_MA_LP_GRAPHICAL_NOTE } from "./graphical";

export { UP_MA_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-lp-` here and `upmlp-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_LP_NOTES: Record<string, SubtopicNote> = {
  "upm-lp-inequalities": UP_MA_LP_INEQUALITIES_NOTE,
  "upm-lp-graphical": UP_MA_LP_GRAPHICAL_NOTE,
};

export const UP_MA_LP_SLUGS = Object.keys(UP_MA_LP_NOTES);
