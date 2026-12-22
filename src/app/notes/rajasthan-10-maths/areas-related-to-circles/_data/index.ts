import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_AR_CIRCLE_NOTE } from "./circle";
import { RT_MA_AR_SECTOR_NOTE } from "./sector";

export { RT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-ar-` here and `rtmar-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "rtm-ar-circle": RT_MA_AR_CIRCLE_NOTE,
  "rtm-ar-sector": RT_MA_AR_SECTOR_NOTE,
};

export const RT_MA_AR_SLUGS = Object.keys(RT_MA_AR_NOTES);
