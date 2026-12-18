import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_IT_BRANCHES_NOTE } from "./branches";
import { UP_MA_IT_EVALUATE_NOTE } from "./evaluate";
import { UP_MA_IT_PROPERTIES_NOTE } from "./properties";

export { UP_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-it-` here and `upmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "upm-it-branches": UP_MA_IT_BRANCHES_NOTE,
  "upm-it-evaluate": UP_MA_IT_EVALUATE_NOTE,
  "upm-it-properties": UP_MA_IT_PROPERTIES_NOTE,
};

export const UP_MA_IT_SLUGS = Object.keys(UP_MA_IT_NOTES);
