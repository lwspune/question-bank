import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_RF_RELATIONS_NOTE } from "./relations";
import { BH_MA_RF_FUNCTIONS_NOTE } from "./functions";
import { BH_MA_RF_COMPOSITION_NOTE } from "./composition";
import { BH_MA_RF_BINARY_NOTE } from "./binary";

export { BH_MA_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-rf-` here and `bhmrf-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_RF_NOTES: Record<string, SubtopicNote> = {
  "bhm-rf-relations": BH_MA_RF_RELATIONS_NOTE,
  "bhm-rf-functions": BH_MA_RF_FUNCTIONS_NOTE,
  "bhm-rf-composition": BH_MA_RF_COMPOSITION_NOTE,
  "bhm-rf-binary": BH_MA_RF_BINARY_NOTE,
};

export const BH_MA_RF_SLUGS = Object.keys(BH_MA_RF_NOTES);
