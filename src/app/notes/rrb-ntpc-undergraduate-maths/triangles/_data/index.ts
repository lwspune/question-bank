import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_TR_PROPERTIES_NOTE } from "./properties";

export { RRU_TRIANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-tr-` here and `rrutr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/triangles.ts). Order matches `subtopicOrder`.
 */
export const RRU_TRIANGLES_NOTES: Record<string, SubtopicNote> = {
  "rru-tr-properties": RRU_TR_PROPERTIES_NOTE,
};

export const RRU_TRIANGLES_SLUGS = Object.keys(RRU_TRIANGLES_NOTES);
