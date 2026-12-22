import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_CG_PLANE_NOTE } from "./plane";
import { KT_MA_CG_DISTANCE_NOTE } from "./distance";
import { KT_MA_CG_SECTION_NOTE } from "./section";
import { KT_MA_CG_AREA_NOTE } from "./area";

export { KT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-cg-` here and `ktmcg-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "ktm-cg-plane": KT_MA_CG_PLANE_NOTE,
  "ktm-cg-distance": KT_MA_CG_DISTANCE_NOTE,
  "ktm-cg-section": KT_MA_CG_SECTION_NOTE,
  "ktm-cg-area": KT_MA_CG_AREA_NOTE,
};

export const KT_MA_CG_SLUGS = Object.keys(KT_MA_CG_NOTES);
