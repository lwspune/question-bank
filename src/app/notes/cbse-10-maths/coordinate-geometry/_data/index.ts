import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_CG_DISTANCE_NOTE } from "./distance";
import { CT_MA_CG_SECTION_NOTE } from "./section";

export { CT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-cg-` here and `ctmcg-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "ctm-cg-distance": CT_MA_CG_DISTANCE_NOTE,
  "ctm-cg-section": CT_MA_CG_SECTION_NOTE,
};

export const CT_MA_CG_SLUGS = Object.keys(CT_MA_CG_NOTES);
