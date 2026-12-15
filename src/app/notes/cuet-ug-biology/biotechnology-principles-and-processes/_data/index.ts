import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_BP_TOOLS_NOTE } from "./tools";
import { CUET_BI_BP_PROCESS_NOTE } from "./process";

export { CUET_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-bp-` here and `cuetbbp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/biotechnology-principles-and-processes.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "cuetb-bp-tools": CUET_BI_BP_TOOLS_NOTE,
  "cuetb-bp-process": CUET_BI_BP_PROCESS_NOTE,
};

export const CUET_BI_BP_SLUGS = Object.keys(CUET_BI_BP_NOTES);
