import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_EW_WAVES_NOTE } from "./waves";
import { CUET_PH_EW_SPECTRUM_NOTE } from "./spectrum";

export { CUET_PH_EW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/electromagnetic-waves/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ew-` here and `cuetpew-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/electromagnetic-waves.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_EW_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ew-waves": CUET_PH_EW_WAVES_NOTE,
  "cuetp-ew-spectrum": CUET_PH_EW_SPECTRUM_NOTE,
};

export const CUET_PH_EW_SLUGS = Object.keys(CUET_PH_EW_NOTES);
