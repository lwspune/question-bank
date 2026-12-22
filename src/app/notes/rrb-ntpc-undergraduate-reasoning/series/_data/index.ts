import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RSE_COUNTING_NOTE } from "./counting";
import { RRU_RSE_CLUSTERS_NOTE } from "./clusters";
import { RRU_RSE_DIFFERENCES_NOTE } from "./differences";
import { RRU_RSE_MULTIPLY_NOTE } from "./multiply";
import { RRU_RSE_ALPHANUMERIC_NOTE } from "./alphanumeric";

export { RRU_SERIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rse-` here and `rrurse-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/series.ts). Order matches `subtopicOrder`.
 */
export const RRU_SERIES_NOTES: Record<string, SubtopicNote> = {
  "rru-rse-counting": RRU_RSE_COUNTING_NOTE,
  "rru-rse-clusters": RRU_RSE_CLUSTERS_NOTE,
  "rru-rse-differences": RRU_RSE_DIFFERENCES_NOTE,
  "rru-rse-multiply": RRU_RSE_MULTIPLY_NOTE,
  "rru-rse-alphanumeric": RRU_RSE_ALPHANUMERIC_NOTE,
};

export const RRU_SERIES_SLUGS = Object.keys(RRU_SERIES_NOTES);
