import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_AI_SIMPLE_NOTE } from "./simple";
import { UP_MA_AI_LINE_NOTE } from "./line";
import { UP_MA_AI_BETWEEN_NOTE } from "./between";

export { UP_MA_AI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/application-of-integrals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-ai-` here and `upmai-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_AI_NOTES: Record<string, SubtopicNote> = {
  "upm-ai-simple": UP_MA_AI_SIMPLE_NOTE,
  "upm-ai-line": UP_MA_AI_LINE_NOTE,
  "upm-ai-between": UP_MA_AI_BETWEEN_NOTE,
};

export const UP_MA_AI_SLUGS = Object.keys(UP_MA_AI_NOTES);
