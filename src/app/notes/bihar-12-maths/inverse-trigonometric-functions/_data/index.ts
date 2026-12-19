import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_IT_PRINCIPAL_NOTE } from "./principal";
import { BH_MA_IT_EVALUATE_NOTE } from "./evaluate";
import { BH_MA_IT_PROPERTIES_NOTE } from "./properties";

export { BH_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-it-` here and `bhmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "bhm-it-principal": BH_MA_IT_PRINCIPAL_NOTE,
  "bhm-it-evaluate": BH_MA_IT_EVALUATE_NOTE,
  "bhm-it-properties": BH_MA_IT_PROPERTIES_NOTE,
};

export const BH_MA_IT_SLUGS = Object.keys(BH_MA_IT_NOTES);
