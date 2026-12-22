import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_AR_SECTOR_NOTE } from "./sector";
import { KT_MA_AR_SEGMENT_NOTE } from "./segment";
import { KT_MA_AR_COMBINED_NOTE } from "./combined";

export { KT_MA_AR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/areas-related-to-circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-ar-` here and `ktmar-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_AR_NOTES: Record<string, SubtopicNote> = {
  "ktm-ar-sector": KT_MA_AR_SECTOR_NOTE,
  "ktm-ar-segment": KT_MA_AR_SEGMENT_NOTE,
  "ktm-ar-combined": KT_MA_AR_COMBINED_NOTE,
};

export const KT_MA_AR_SLUGS = Object.keys(KT_MA_AR_NOTES);
