import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_SV_SINGLE_NOTE } from "./single";
import { BT_MA_SV_CONVERSION_NOTE } from "./conversion";
import { BT_MA_SV_FRUSTUM_NOTE } from "./frustum";

export { BT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-sv-` here and `btmsv-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "btm-sv-single": BT_MA_SV_SINGLE_NOTE,
  "btm-sv-conversion": BT_MA_SV_CONVERSION_NOTE,
  "btm-sv-frustum": BT_MA_SV_FRUSTUM_NOTE,
};

export const BT_MA_SV_SLUGS = Object.keys(BT_MA_SV_NOTES);
