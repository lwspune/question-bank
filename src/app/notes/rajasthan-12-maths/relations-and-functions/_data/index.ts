import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_RF_TYPES_NOTE } from "./types";
import { RJ_MA_RF_ONTO_NOTE } from "./onto";
import { RJ_MA_RF_COMPOSITION_NOTE } from "./composition";

export { RJ_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-rf-` here and `rjmrf-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "rjm-rf-types": RJ_MA_RF_TYPES_NOTE,
  "rjm-rf-onto": RJ_MA_RF_ONTO_NOTE,
  "rjm-rf-composition": RJ_MA_RF_COMPOSITION_NOTE,
};

export const RJ_MA_RF_SLUGS = Object.keys(RJ_MA_RF_NOTES);
