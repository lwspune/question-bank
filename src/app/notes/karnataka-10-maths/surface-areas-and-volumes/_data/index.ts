import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_SV_SINGLE_NOTE } from "./single";
import { KT_MA_SV_SURFACE_NOTE } from "./surface";
import { KT_MA_SV_VOLUME_NOTE } from "./volume";
import { KT_MA_SV_FRUSTUM_NOTE } from "./frustum";

export { KT_MA_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/surface-areas-and-volumes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-sv-` here and `ktmsv-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_SV_NOTES: Record<string, SubtopicNote> = {
  "ktm-sv-single": KT_MA_SV_SINGLE_NOTE,
  "ktm-sv-surface": KT_MA_SV_SURFACE_NOTE,
  "ktm-sv-volume": KT_MA_SV_VOLUME_NOTE,
  "ktm-sv-frustum": KT_MA_SV_FRUSTUM_NOTE,
};

export const KT_MA_SV_SLUGS = Object.keys(KT_MA_SV_NOTES);
