import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_TD_AVERAGE_NOTE } from "./average";
import { RRB_TD_TRAINS_NOTE } from "./trains";
import { RRB_TD_BOATS_NOTE } from "./boats";
import { RRB_TD_LAPS_NOTE } from "./laps";

export { RRB_TSD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/tsd/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-td-` here and `rrbtd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/tsd.ts). Order matches `subtopicOrder`.
 */
export const RRB_TSD_NOTES: Record<string, SubtopicNote> = {
  "rrb-td-average": RRB_TD_AVERAGE_NOTE,
  "rrb-td-trains": RRB_TD_TRAINS_NOTE,
  "rrb-td-boats": RRB_TD_BOATS_NOTE,
  "rrb-td-laps": RRB_TD_LAPS_NOTE,
};

export const RRB_TSD_SLUGS = Object.keys(RRB_TSD_NOTES);
