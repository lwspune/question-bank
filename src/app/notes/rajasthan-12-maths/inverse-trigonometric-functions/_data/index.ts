import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_IT_RANGES_NOTE } from "./ranges";
import { RJ_MA_IT_RULES_NOTE } from "./rules";

export { RJ_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-it-` here and `rjmit-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "rjm-it-ranges": RJ_MA_IT_RANGES_NOTE,
  "rjm-it-rules": RJ_MA_IT_RULES_NOTE,
};

export const RJ_MA_IT_SLUGS = Object.keys(RJ_MA_IT_NOTES);
