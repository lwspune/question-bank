import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_GS_SECURITY_NOTE } from "./security";
import { MPSCS_GS_DEVELOPMENT_NOTE } from "./development";

export { MPSCS_GOVERNMENT_SCHEMES_AND_PROGRAMMES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-economics/government-schemes-and-programmes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-gs-` here and `mpscsgs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/government-schemes-and-programmes.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_GOVERNMENT_SCHEMES_AND_PROGRAMMES_NOTES: Record<string, SubtopicNote> = {
  "mpscs-gs-security": MPSCS_GS_SECURITY_NOTE,
  "mpscs-gs-development": MPSCS_GS_DEVELOPMENT_NOTE,
};

export const MPSCS_GOVERNMENT_SCHEMES_AND_PROGRAMMES_SLUGS = Object.keys(MPSCS_GOVERNMENT_SCHEMES_AND_PROGRAMMES_NOTES);
