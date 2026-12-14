import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_PD_THINKERS_NOTE } from "./thinkers";
import { MPSCS_PD_INDICES_NOTE } from "./indices";
import { MPSCS_PD_SUSTAINABLE_NOTE } from "./sustainable";
import { MPSCS_PD_PLANS_NOTE } from "./plans";
import { MPSCS_PD_POPULATION_NOTE } from "./population";

export { MPSCS_PLANNING_AND_DEVELOPMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-economics/planning-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-pd-` here and `mpscspd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/planning-and-development.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_PLANNING_AND_DEVELOPMENT_NOTES: Record<string, SubtopicNote> = {
  "mpscs-pd-thinkers": MPSCS_PD_THINKERS_NOTE,
  "mpscs-pd-indices": MPSCS_PD_INDICES_NOTE,
  "mpscs-pd-sustainable": MPSCS_PD_SUSTAINABLE_NOTE,
  "mpscs-pd-plans": MPSCS_PD_PLANS_NOTE,
  "mpscs-pd-population": MPSCS_PD_POPULATION_NOTE,
};

export const MPSCS_PLANNING_AND_DEVELOPMENT_SLUGS = Object.keys(MPSCS_PLANNING_AND_DEVELOPMENT_NOTES);
