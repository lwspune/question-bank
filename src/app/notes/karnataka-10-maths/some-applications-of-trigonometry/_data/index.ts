import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_AT_ELEVATION_NOTE } from "./elevation";

export { KT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-at-` here and `ktmat-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "ktm-at-elevation": KT_MA_AT_ELEVATION_NOTE,
};

export const KT_MA_AT_SLUGS = Object.keys(KT_MA_AT_NOTES);
