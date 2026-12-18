import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_DE_ORDER_NOTE } from "./order";
import { UP_MA_DE_GENERAL_NOTE } from "./general";
import { UP_MA_DE_SEPARABLE_NOTE } from "./separable";
import { UP_MA_DE_HOMOGENEOUS_NOTE } from "./homogeneous";
import { UP_MA_DE_LINEAR_NOTE } from "./linear";

export { UP_MA_DE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/differential-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-de-` here and `upmde-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_DE_NOTES: Record<string, SubtopicNote> = {
  "upm-de-order": UP_MA_DE_ORDER_NOTE,
  "upm-de-general": UP_MA_DE_GENERAL_NOTE,
  "upm-de-separable": UP_MA_DE_SEPARABLE_NOTE,
  "upm-de-homogeneous": UP_MA_DE_HOMOGENEOUS_NOTE,
  "upm-de-linear": UP_MA_DE_LINEAR_NOTE,
};

export const UP_MA_DE_SLUGS = Object.keys(UP_MA_DE_NOTES);
