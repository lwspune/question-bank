import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_ST_TECHNOLOGY_NOTE } from "./technology";

export { MPSCS_SCIENCE_AND_TECHNOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-general-science/science-and-technology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-st-` here and `mpscsst-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/science-and-technology.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_SCIENCE_AND_TECHNOLOGY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-st-technology": MPSCS_ST_TECHNOLOGY_NOTE,
};

export const MPSCS_SCIENCE_AND_TECHNOLOGY_SLUGS = Object.keys(MPSCS_SCIENCE_AND_TECHNOLOGY_NOTES);
