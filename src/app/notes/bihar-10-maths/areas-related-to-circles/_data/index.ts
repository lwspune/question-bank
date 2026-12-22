import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_AR_CIRCLE_NOTE } from "./circle";
import { BT_MA_AR_SECTOR_NOTE } from "./sector";

export { BT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-ar-` here and `btmar-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "btm-ar-circle": BT_MA_AR_CIRCLE_NOTE,
  "btm-ar-sector": BT_MA_AR_SECTOR_NOTE,
};

export const BT_MA_AR_SLUGS = Object.keys(BT_MA_AR_NOTES);
