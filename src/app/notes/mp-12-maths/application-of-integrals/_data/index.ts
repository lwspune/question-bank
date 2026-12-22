import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_AI_CURVES_NOTE } from "./curves";
import { MP_MA_AI_LINE_NOTE } from "./line";

export { MP_MA_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-ai-` here and `mpmai-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_AI_NOTES: Record<string, SubtopicNote> = {
  "mpm-ai-curves": MP_MA_AI_CURVES_NOTE,
  "mpm-ai-line": MP_MA_AI_LINE_NOTE,
};

export const MP_MA_AI_SLUGS = Object.keys(MP_MA_AI_NOTES);
