import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_EC_PRODUCTIVITY_NOTE } from "./productivity";
import { CUET_BI_EC_ENERGY_NOTE } from "./energy";

export { CUET_BI_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/ecosystem/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-ec-` here and `cuetbec-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/ecosystem.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_EC_NOTES: Record<string, SubtopicNote> = {
  "cuetb-ec-productivity": CUET_BI_EC_PRODUCTIVITY_NOTE,
  "cuetb-ec-energy": CUET_BI_EC_ENERGY_NOTE,
};

export const CUET_BI_EC_SLUGS = Object.keys(CUET_BI_EC_NOTES);
