import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_ST_LIST_NOTE } from "./list";
import { RRU_ST_TABLES_NOTE } from "./tables";

export { RRU_STATISTICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-st-` here and `rrust-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/statistics.ts). Order matches `subtopicOrder`.
 */
export const RRU_STATISTICS_NOTES: Record<string, SubtopicNote> = {
  "rru-st-list": RRU_ST_LIST_NOTE,
  "rru-st-tables": RRU_ST_TABLES_NOTE,
};

export const RRU_STATISTICS_SLUGS = Object.keys(RRU_STATISTICS_NOTES);
