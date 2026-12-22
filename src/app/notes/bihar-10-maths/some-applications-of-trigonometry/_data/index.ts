import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_AT_ELEVATION_NOTE } from "./elevation";

export { BT_MA_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/some-applications-of-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-at-` here and `btmat-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_AT_NOTES: Record<string, SubtopicNote> = {
  "btm-at-elevation": BT_MA_AT_ELEVATION_NOTE,
};

export const BT_MA_AT_SLUGS = Object.keys(BT_MA_AT_NOTES);
