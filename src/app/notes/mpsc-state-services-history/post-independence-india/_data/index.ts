import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_PI_STATES_NOTE } from "./states";
import { MPSCS_PI_EDUCATION_NOTE } from "./education";
import { MPSCS_PI_POLITICS_NOTE } from "./politics";

export { MPSCS_POST_INDEPENDENCE_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/post-independence-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-pi-` here and `mpscspi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/post-independence-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_POST_INDEPENDENCE_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-pi-states": MPSCS_PI_STATES_NOTE,
  "mpscs-pi-education": MPSCS_PI_EDUCATION_NOTE,
  "mpscs-pi-politics": MPSCS_PI_POLITICS_NOTE,
};

export const MPSCS_POST_INDEPENDENCE_INDIA_SLUGS = Object.keys(MPSCS_POST_INDEPENDENCE_INDIA_NOTES);
