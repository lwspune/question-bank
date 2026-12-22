import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_DT_PROPERTIES_NOTE } from "./properties";
import { KA_MA_DT_AREA_NOTE } from "./area";
import { KA_MA_DT_INVERSE_NOTE } from "./inverse";
import { KA_MA_DT_EQUATIONS_NOTE } from "./equations";

export { KA_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-dt-` here and `kamdt-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "kam-dt-properties": KA_MA_DT_PROPERTIES_NOTE,
  "kam-dt-area": KA_MA_DT_AREA_NOTE,
  "kam-dt-inverse": KA_MA_DT_INVERSE_NOTE,
  "kam-dt-equations": KA_MA_DT_EQUATIONS_NOTE,
};

export const KA_MA_DT_SLUGS = Object.keys(KA_MA_DT_NOTES);
