import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_AC_CIRCUITS_NOTE } from "./circuits";

export { CUET_PH_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/alternating-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ac-` here and `cuetpac-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/alternating-current.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_AC_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ac-circuits": CUET_PH_AC_CIRCUITS_NOTE,
};

export const CUET_PH_AC_SLUGS = Object.keys(CUET_PH_AC_NOTES);
