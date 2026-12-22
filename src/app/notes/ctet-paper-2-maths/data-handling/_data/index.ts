import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_DH_DATA_NOTE } from "./data";

export { C2_MA_DH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/data-handling/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-dh-` here and `c2mdh-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_DH_NOTES: Record<string, SubtopicNote> = {
  "c2m-dh-data": C2_MA_DH_DATA_NOTE,
};

export const C2_MA_DH_SLUGS = Object.keys(C2_MA_DH_NOTES);
