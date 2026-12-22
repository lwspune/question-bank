import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_SV_SINGLE_NOTE } from "./single";
import { RT_MA_SV_SURFACE_NOTE } from "./surface";
import { RT_MA_SV_VOLUME_NOTE } from "./volume";
import { RT_MA_SV_FRUSTUM_NOTE } from "./frustum";

export { RT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-sv-` here and `rtmsv-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "rtm-sv-single": RT_MA_SV_SINGLE_NOTE,
  "rtm-sv-surface": RT_MA_SV_SURFACE_NOTE,
  "rtm-sv-volume": RT_MA_SV_VOLUME_NOTE,
  "rtm-sv-frustum": RT_MA_SV_FRUSTUM_NOTE,
};

export const RT_MA_SV_SLUGS = Object.keys(RT_MA_SV_NOTES);
