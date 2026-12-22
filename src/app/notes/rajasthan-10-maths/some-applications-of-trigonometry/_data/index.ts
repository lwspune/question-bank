import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_AT_ELEVATION_NOTE } from "./elevation";
import { RT_MA_AT_DEPRESSION_NOTE } from "./depression";

export { RT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-at-` here and `rtmat-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "rtm-at-elevation": RT_MA_AT_ELEVATION_NOTE,
  "rtm-at-depression": RT_MA_AT_DEPRESSION_NOTE,
};

export const RT_MA_AT_SLUGS = Object.keys(RT_MA_AT_NOTES);
