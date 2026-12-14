import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_AT_ATOM_NOTE } from "./atom";

export { CUET_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-at-` here and `cuetpat-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/atoms.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "cuetp-at-atom": CUET_PH_AT_ATOM_NOTE,
};

export const CUET_PH_AT_SLUGS = Object.keys(CUET_PH_AT_NOTES);
