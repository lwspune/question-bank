import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_TD_BASICS_NOTE } from "./basics";
import { RRU_TD_AVERAGE_NOTE } from "./average";
import { RRU_TD_CHANGES_NOTE } from "./changes";
import { RRU_TD_TRAINS_NOTE } from "./trains";

export { RRU_TSD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/tsd/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-td-` here and `rrutd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/tsd.ts). Order matches `subtopicOrder`.
 */
export const RRU_TSD_NOTES: Record<string, SubtopicNote> = {
  "rru-td-basics": RRU_TD_BASICS_NOTE,
  "rru-td-average": RRU_TD_AVERAGE_NOTE,
  "rru-td-changes": RRU_TD_CHANGES_NOTE,
  "rru-td-trains": RRU_TD_TRAINS_NOTE,
};

export const RRU_TSD_SLUGS = Object.keys(RRU_TSD_NOTES);
