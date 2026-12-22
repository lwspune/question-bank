import type { SubtopicNote } from "@/app/notes/_types";
import { RT_MA_CG_PLANE_NOTE } from "./plane";
import { RT_MA_CG_DISTANCE_NOTE } from "./distance";
import { RT_MA_CG_SECTION_NOTE } from "./section";
import { RT_MA_CG_AREA_NOTE } from "./area";

export { RT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtm-cg-` here and `rtmcg-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "rtm-cg-plane": RT_MA_CG_PLANE_NOTE,
  "rtm-cg-distance": RT_MA_CG_DISTANCE_NOTE,
  "rtm-cg-section": RT_MA_CG_SECTION_NOTE,
  "rtm-cg-area": RT_MA_CG_AREA_NOTE,
};

export const RT_MA_CG_SLUGS = Object.keys(RT_MA_CG_NOTES);
