import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_AC_FESTIVALS_NOTE } from "./festivals";
import { MPSCS_AC_DANCE_NOTE } from "./dance";

export { MPSCS_ART_AND_CULTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/art-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ac-` here and `mpscsac-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/art-and-culture.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_ART_AND_CULTURE_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ac-festivals": MPSCS_AC_FESTIVALS_NOTE,
  "mpscs-ac-dance": MPSCS_AC_DANCE_NOTE,
};

export const MPSCS_ART_AND_CULTURE_SLUGS = Object.keys(MPSCS_ART_AND_CULTURE_NOTES);
