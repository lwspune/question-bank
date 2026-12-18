import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_RF_RELATIONS_NOTE } from "./relations";
import { UP_MA_RF_EQUIVALENCE_NOTE } from "./equivalence";
import { UP_MA_RF_FUNCTIONS_NOTE } from "./functions";
import { UP_MA_RF_COMPOSITION_NOTE } from "./composition";

export { UP_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-rf-` here and `upmrf-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "upm-rf-relations": UP_MA_RF_RELATIONS_NOTE,
  "upm-rf-equivalence": UP_MA_RF_EQUIVALENCE_NOTE,
  "upm-rf-functions": UP_MA_RF_FUNCTIONS_NOTE,
  "upm-rf-composition": UP_MA_RF_COMPOSITION_NOTE,
};

export const UP_MA_RF_SLUGS = Object.keys(UP_MA_RF_NOTES);
