import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_DT_PROPERTIES_NOTE } from "./properties";
import { BH_MA_DT_INVERSE_NOTE } from "./inverse";

export { BH_MA_DT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/determinants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-dt-` here and `bhmdt-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_DT_NOTES: Record<string, SubtopicNote> = {
  "bhm-dt-properties": BH_MA_DT_PROPERTIES_NOTE,
  "bhm-dt-inverse": BH_MA_DT_INVERSE_NOTE,
};

export const BH_MA_DT_SLUGS = Object.keys(BH_MA_DT_NOTES);
