import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_HC_HISTORY_NOTE } from "./history";
import { RMS6_HC_MONUMENTS_NOTE } from "./monuments";
import { RMS6_HC_CULTURE_NOTE } from "./culture";

export { RMS6_HISTORY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/history-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-hc-` here and `rms6hc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/history-and-culture.ts). Order matches `subtopicOrder`.
 */
export const RMS6_HISTORY_NOTES: Record<string, SubtopicNote> = {
  "rms6-hc-history": RMS6_HC_HISTORY_NOTE,
  "rms6-hc-monuments": RMS6_HC_MONUMENTS_NOTE,
  "rms6-hc-culture": RMS6_HC_CULTURE_NOTE,
};

export const RMS6_HISTORY_SLUGS = Object.keys(RMS6_HISTORY_NOTES);
