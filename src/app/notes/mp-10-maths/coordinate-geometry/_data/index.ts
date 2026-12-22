import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_CG_PLANE_NOTE } from "./plane";
import { MT_MA_CG_DISTANCE_NOTE } from "./distance";
import { MT_MA_CG_SECTION_NOTE } from "./section";
import { MT_MA_CG_AREA_NOTE } from "./area";

export { MT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-cg-` here and `mtmcg-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "mtm-cg-plane": MT_MA_CG_PLANE_NOTE,
  "mtm-cg-distance": MT_MA_CG_DISTANCE_NOTE,
  "mtm-cg-section": MT_MA_CG_SECTION_NOTE,
  "mtm-cg-area": MT_MA_CG_AREA_NOTE,
};

export const MT_MA_CG_SLUGS = Object.keys(MT_MA_CG_NOTES);
