import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_EL_GLOBAL_NOTE } from "./global";
import { MPSCS_EL_INDIA_NOTE } from "./india";

export { MPSCS_ENVIRONMENTAL_LAWS_AND_INSTITUTIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-environment/environmental-laws-and-institutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-el-` here and `mpscsel-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/environmental-laws-and-institutions.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_ENVIRONMENTAL_LAWS_AND_INSTITUTIONS_NOTES: Record<string, SubtopicNote> = {
  "mpscs-el-global": MPSCS_EL_GLOBAL_NOTE,
  "mpscs-el-india": MPSCS_EL_INDIA_NOTE,
};

export const MPSCS_ENVIRONMENTAL_LAWS_AND_INSTITUTIONS_SLUGS = Object.keys(MPSCS_ENVIRONMENTAL_LAWS_AND_INSTITUTIONS_NOTES);
