import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_MM_MAGNETS_NOTE } from "./magnets";

export { CUET_PH_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/magnetism-and-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-mm-` here and `cuetpmm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/magnetism-and-matter.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_MM_NOTES: Record<string, SubtopicNote> = {
  "cuetp-mm-magnets": CUET_PH_MM_MAGNETS_NOTE,
};

export const CUET_PH_MM_SLUGS = Object.keys(CUET_PH_MM_NOTES);
