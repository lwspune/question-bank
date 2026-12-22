import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_SFD_FAITHS_NOTE } from "./faiths";
import { CHSL_SFD_STATES_NOTE } from "./states";

export { CHSL_FESTIVALS_AND_DAYS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-static-gk/festivals-and-days/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-sfd-` here and `chslsfd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/festivals-and-days.ts). Order matches `subtopicOrder`.
 */
export const CHSL_FESTIVALS_AND_DAYS_NOTES: Record<string, SubtopicNote> = {
  "chsl-sfd-faiths": CHSL_SFD_FAITHS_NOTE,
  "chsl-sfd-states": CHSL_SFD_STATES_NOTE,
};

export const CHSL_FESTIVALS_AND_DAYS_SLUGS = Object.keys(CHSL_FESTIVALS_AND_DAYS_NOTES);
