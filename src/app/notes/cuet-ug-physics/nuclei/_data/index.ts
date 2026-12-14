import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_NU_NUCLEUS_NOTE } from "./nucleus";

export { CUET_PH_NU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/nuclei/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-nu-` here and `cuetpnu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/nuclei.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_NU_NOTES: Record<string, SubtopicNote> = {
  "cuetp-nu-nucleus": CUET_PH_NU_NUCLEUS_NOTE,
};

export const CUET_PH_NU_SLUGS = Object.keys(CUET_PH_NU_NOTES);
