import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RSE_DIFFERENCES_NOTE } from "./differences";
import { RRB_RSE_POWERS_NOTE } from "./powers";
import { RRB_RSE_CLUSTERS_NOTE } from "./clusters";
import { RRB_RSE_DROPPING_NOTE } from "./dropping";
import { RRB_RSE_COUNTING_NOTE } from "./counting";

export { RRB_SERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rse-` here and `rrbrse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/series.ts). Order matches `subtopicOrder`.
 */
export const RRB_SERIES_NOTES: Record<string, SubtopicNote> = {
  "rrb-rse-differences": RRB_RSE_DIFFERENCES_NOTE,
  "rrb-rse-powers": RRB_RSE_POWERS_NOTE,
  "rrb-rse-clusters": RRB_RSE_CLUSTERS_NOTE,
  "rrb-rse-dropping": RRB_RSE_DROPPING_NOTE,
  "rrb-rse-counting": RRB_RSE_COUNTING_NOTE,
};

export const RRB_SERIES_SLUGS = Object.keys(RRB_SERIES_NOTES);
