import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BS_OR_STRUCTURE_NOTE } from "./structure";
import { CUET_BS_OR_DELEGATION_NOTE } from "./delegation";

export { CUET_BS_OR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-business-studies/organising/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuets-or-` here and `cuetsor-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/business-studies/organising.ts). Order matches `subtopicOrder`.
 */
export const CUET_BS_OR_NOTES: Record<string, SubtopicNote> = {
  "cuets-or-structure": CUET_BS_OR_STRUCTURE_NOTE,
  "cuets-or-delegation": CUET_BS_OR_DELEGATION_NOTE,
};

export const CUET_BS_OR_SLUGS = Object.keys(CUET_BS_OR_NOTES);
