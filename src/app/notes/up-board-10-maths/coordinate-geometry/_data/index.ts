import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_CG_DISTANCE_NOTE } from "./distance";
import { UT_MA_CG_SECTION_NOTE } from "./section";

export { UT_MA_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/coordinate-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-cg-` here and `utmcg-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_CG_NOTES: Record<string, SubtopicNote> = {
  "utm-cg-distance": UT_MA_CG_DISTANCE_NOTE,
  "utm-cg-section": UT_MA_CG_SECTION_NOTE,
};

export const UT_MA_CG_SLUGS = Object.keys(UT_MA_CG_NOTES);
