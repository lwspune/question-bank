import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_JU_COURTS_NOTE } from "./courts";
import { MPSCS_JU_REVIEW_NOTE } from "./review";

export { MPSCS_JUDICIARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/judiciary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ju-` here and `mpscsju-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/judiciary.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_JUDICIARY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ju-courts": MPSCS_JU_COURTS_NOTE,
  "mpscs-ju-review": MPSCS_JU_REVIEW_NOTE,
};

export const MPSCS_JUDICIARY_SLUGS = Object.keys(MPSCS_JUDICIARY_NOTES);
