import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_CG_PLANE_NOTE } from "./plane";
import { BT_MA_CG_DISTANCE_NOTE } from "./distance";
import { BT_MA_CG_SECTION_NOTE } from "./section";
import { BT_MA_CG_AREA_NOTE } from "./area";

export { BT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-cg-` here and `btmcg-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "btm-cg-plane": BT_MA_CG_PLANE_NOTE,
  "btm-cg-distance": BT_MA_CG_DISTANCE_NOTE,
  "btm-cg-section": BT_MA_CG_SECTION_NOTE,
  "btm-cg-area": BT_MA_CG_AREA_NOTE,
};

export const BT_MA_CG_SLUGS = Object.keys(BT_MA_CG_NOTES);
