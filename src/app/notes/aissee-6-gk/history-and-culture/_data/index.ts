import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_HC_HISTORY_NOTE } from "./history";
import { AIS6_HC_MONUMENTS_NOTE } from "./monuments";
import { AIS6_HC_CULTURE_NOTE } from "./culture";

export { AIS6_HISTORY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/history-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-hc-` here and `ais6hc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/history-and-culture.ts). Order matches `subtopicOrder`.
 */
export const AIS6_HISTORY_NOTES: Record<string, SubtopicNote> = {
  "ais6-hc-history": AIS6_HC_HISTORY_NOTE,
  "ais6-hc-monuments": AIS6_HC_MONUMENTS_NOTE,
  "ais6-hc-culture": AIS6_HC_CULTURE_NOTE,
};

export const AIS6_HISTORY_SLUGS = Object.keys(AIS6_HISTORY_NOTES);
