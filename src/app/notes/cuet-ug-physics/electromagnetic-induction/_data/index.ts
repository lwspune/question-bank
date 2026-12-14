import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_EI_FARADAY_NOTE } from "./faraday";
import { CUET_PH_EI_INDUCTANCE_NOTE } from "./inductance";

export { CUET_PH_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ei-` here and `cuetpei-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/electromagnetic-induction.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_EI_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ei-faraday": CUET_PH_EI_FARADAY_NOTE,
  "cuetp-ei-inductance": CUET_PH_EI_INDUCTANCE_NOTE,
};

export const CUET_PH_EI_SLUGS = Object.keys(CUET_PH_EI_NOTES);
