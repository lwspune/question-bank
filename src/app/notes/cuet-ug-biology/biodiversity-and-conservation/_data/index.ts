import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_BC_PATTERNS_NOTE } from "./patterns";
import { CUET_BI_BC_CONSERVATION_NOTE } from "./conservation";

export { CUET_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-bc-` here and `cuetbbc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/biodiversity-and-conservation.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "cuetb-bc-patterns": CUET_BI_BC_PATTERNS_NOTE,
  "cuetb-bc-conservation": CUET_BI_BC_CONSERVATION_NOTE,
};

export const CUET_BI_BC_SLUGS = Object.keys(CUET_BI_BC_NOTES);
