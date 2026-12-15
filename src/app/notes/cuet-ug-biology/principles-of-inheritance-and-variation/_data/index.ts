import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_PI_MENDEL_NOTE } from "./mendel";
import { CUET_BI_PI_MENDELIAN_NOTE } from "./mendelian";
import { CUET_BI_PI_CHROMOSOMAL_NOTE } from "./chromosomal";

export { CUET_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-pi-` here and `cuetbpi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/principles-of-inheritance-and-variation.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "cuetb-pi-mendel": CUET_BI_PI_MENDEL_NOTE,
  "cuetb-pi-mendelian": CUET_BI_PI_MENDELIAN_NOTE,
  "cuetb-pi-chromosomal": CUET_BI_PI_CHROMOSOMAL_NOTE,
};

export const CUET_BI_PI_SLUGS = Object.keys(CUET_BI_PI_NOTES);
