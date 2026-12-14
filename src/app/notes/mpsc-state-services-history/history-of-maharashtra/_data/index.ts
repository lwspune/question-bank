import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_MH_REFORMERS_NOTE } from "./reformers";
import { MPSCS_MH_RURAL_NOTE } from "./rural";
import { MPSCS_MH_BOMBAY_NOTE } from "./bombay";

export { MPSCS_HISTORY_OF_MAHARASHTRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/history-of-maharashtra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-mh-` here and `mpscsmh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/history-of-maharashtra.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_HISTORY_OF_MAHARASHTRA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-mh-reformers": MPSCS_MH_REFORMERS_NOTE,
  "mpscs-mh-rural": MPSCS_MH_RURAL_NOTE,
  "mpscs-mh-bombay": MPSCS_MH_BOMBAY_NOTE,
};

export const MPSCS_HISTORY_OF_MAHARASHTRA_SLUGS = Object.keys(MPSCS_HISTORY_OF_MAHARASHTRA_NOTES);
