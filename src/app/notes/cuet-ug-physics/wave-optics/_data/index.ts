import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_WO_WAVES_NOTE } from "./waves";

export { CUET_PH_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/wave-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-wo-` here and `cuetpwo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/wave-optics.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_WO_NOTES: Record<string, SubtopicNote> = {
  "cuetp-wo-waves": CUET_PH_WO_WAVES_NOTE,
};

export const CUET_PH_WO_SLUGS = Object.keys(CUET_PH_WO_NOTES);
