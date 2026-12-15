import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_OP_POPULATION_NOTE } from "./population";
import { CUET_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { CUET_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-op-` here and `cuetbop-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/organisms-and-populations.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "cuetb-op-population": CUET_BI_OP_POPULATION_NOTE,
  "cuetb-op-interactions": CUET_BI_OP_INTERACTIONS_NOTE,
};

export const CUET_BI_OP_SLUGS = Object.keys(CUET_BI_OP_NOTES);
