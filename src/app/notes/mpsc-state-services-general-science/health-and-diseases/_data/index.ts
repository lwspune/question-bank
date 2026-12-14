import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_HD_DISEASES_NOTE } from "./diseases";
import { MPSCS_HD_NUTRITION_NOTE } from "./nutrition";

export { MPSCS_HEALTH_AND_DISEASES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-general-science/health-and-diseases/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-hd-` here and `mpscshd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/health-and-diseases.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_HEALTH_AND_DISEASES_NOTES: Record<string, SubtopicNote> = {
  "mpscs-hd-diseases": MPSCS_HD_DISEASES_NOTE,
  "mpscs-hd-nutrition": MPSCS_HD_NUTRITION_NOTE,
};

export const MPSCS_HEALTH_AND_DISEASES_SLUGS = Object.keys(MPSCS_HEALTH_AND_DISEASES_NOTES);
