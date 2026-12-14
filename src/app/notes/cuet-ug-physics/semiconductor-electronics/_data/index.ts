import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_SE_MATERIALS_NOTE } from "./materials";
import { CUET_PH_SE_DEVICES_NOTE } from "./devices";

export { CUET_PH_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/semiconductor-electronics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-se-` here and `cuetpse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/semiconductor-electronics.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_SE_NOTES: Record<string, SubtopicNote> = {
  "cuetp-se-materials": CUET_PH_SE_MATERIALS_NOTE,
  "cuetp-se-devices": CUET_PH_SE_DEVICES_NOTE,
};

export const CUET_PH_SE_SLUGS = Object.keys(CUET_PH_SE_NOTES);
