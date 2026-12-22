import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_RF_RELATIONS_NOTE } from "./relations";
import { KA_MA_RF_EQUIVALENCE_NOTE } from "./equivalence";
import { KA_MA_RF_FUNCTIONS_NOTE } from "./functions";
import { KA_MA_RF_INVERSE_NOTE } from "./inverse";

export { KA_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-rf-` here and `kamrf-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "kam-rf-relations": KA_MA_RF_RELATIONS_NOTE,
  "kam-rf-equivalence": KA_MA_RF_EQUIVALENCE_NOTE,
  "kam-rf-functions": KA_MA_RF_FUNCTIONS_NOTE,
  "kam-rf-inverse": KA_MA_RF_INVERSE_NOTE,
};

export const KA_MA_RF_SLUGS = Object.keys(KA_MA_RF_NOTES);
