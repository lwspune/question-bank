import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_HE_ECONOMIC_NOTE } from "./economic";
import { MPSCS_HE_HUMAN_NOTE } from "./human";

export { MPSCS_HUMAN_AND_ECONOMIC_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-geography/human-and-economic-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-he-` here and `mpscshe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/human-and-economic-geography.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_HUMAN_AND_ECONOMIC_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-he-economic": MPSCS_HE_ECONOMIC_NOTE,
  "mpscs-he-human": MPSCS_HE_HUMAN_NOTE,
};

export const MPSCS_HUMAN_AND_ECONOMIC_GEOGRAPHY_SLUGS = Object.keys(MPSCS_HUMAN_AND_ECONOMIC_GEOGRAPHY_NOTES);
