import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_HH_DISEASES_NOTE } from "./diseases";
import { CUET_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { CUET_BI_HH_DRUGS_NOTE } from "./drugs";

export { CUET_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-hh-` here and `cuetbhh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/human-health-and-disease.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "cuetb-hh-diseases": CUET_BI_HH_DISEASES_NOTE,
  "cuetb-hh-immunity": CUET_BI_HH_IMMUNITY_NOTE,
  "cuetb-hh-drugs": CUET_BI_HH_DRUGS_NOTE,
};

export const CUET_BI_HH_SLUGS = Object.keys(CUET_BI_HH_NOTES);
