import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_MB_DNA_NOTE } from "./dna";
import { CUET_BI_MB_EXPRESSION_NOTE } from "./expression";
import { CUET_BI_MB_GENOME_NOTE } from "./genome";

export { CUET_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-mb-` here and `cuetbmb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/molecular-basis-of-inheritance.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "cuetb-mb-dna": CUET_BI_MB_DNA_NOTE,
  "cuetb-mb-expression": CUET_BI_MB_EXPRESSION_NOTE,
  "cuetb-mb-genome": CUET_BI_MB_GENOME_NOTE,
};

export const CUET_BI_MB_SLUGS = Object.keys(CUET_BI_MB_NOTES);
