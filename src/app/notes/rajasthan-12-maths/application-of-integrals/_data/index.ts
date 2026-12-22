import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_AI_UNDER_NOTE } from "./under";
import { RJ_MA_AI_LINE_NOTE } from "./line";
import { RJ_MA_AI_BETWEEN_NOTE } from "./between";

export { RJ_MA_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-ai-` here and `rjmai-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_AI_NOTES: Record<string, SubtopicNote> = {
  "rjm-ai-under": RJ_MA_AI_UNDER_NOTE,
  "rjm-ai-line": RJ_MA_AI_LINE_NOTE,
  "rjm-ai-between": RJ_MA_AI_BETWEEN_NOTE,
};

export const RJ_MA_AI_SLUGS = Object.keys(RJ_MA_AI_NOTES);
