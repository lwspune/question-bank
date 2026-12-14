import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_AR_LAND_NOTE } from "./land";

export { MPSCS_AGRICULTURE_AND_RURAL_DEVELOPMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-economics/agriculture-and-rural-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ar-` here and `mpscsar-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/agriculture-and-rural-development.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_AGRICULTURE_AND_RURAL_DEVELOPMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ar-land": MPSCS_AR_LAND_NOTE,
};

export const MPSCS_AGRICULTURE_AND_RURAL_DEVELOPMENT_SLUGS = Object.keys(MPSCS_AGRICULTURE_AND_RURAL_DEVELOPMENT_NOTES);
