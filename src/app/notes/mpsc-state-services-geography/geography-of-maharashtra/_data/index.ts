import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_GM_RELIEF_NOTE } from "./relief";
import { MPSCS_GM_RESOURCES_NOTE } from "./resources";
import { MPSCS_GM_POPULATION_NOTE } from "./population";

export { MPSCS_GEOGRAPHY_OF_MAHARASHTRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-geography/geography-of-maharashtra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-gm-` here and `mpscsgm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/geography-of-maharashtra.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_GEOGRAPHY_OF_MAHARASHTRA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-gm-relief": MPSCS_GM_RELIEF_NOTE,
  "mpscs-gm-resources": MPSCS_GM_RESOURCES_NOTE,
  "mpscs-gm-population": MPSCS_GM_POPULATION_NOTE,
};

export const MPSCS_GEOGRAPHY_OF_MAHARASHTRA_SLUGS = Object.keys(MPSCS_GEOGRAPHY_OF_MAHARASHTRA_NOTES);
