import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_ST_UNGROUPED_NOTE } from "./ungrouped";
import { SSC_AL_ST_GROUPED_NOTE } from "./grouped";
import { SSC_AL_ST_PICTORIAL_NOTE } from "./pictorial";

export { SSC_AL_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-st-` here and `ssast-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_ST_NOTES: Record<string, SubtopicNote> = {
  "ssa-st-ungrouped": SSC_AL_ST_UNGROUPED_NOTE,
  "ssa-st-grouped": SSC_AL_ST_GROUPED_NOTE,
  "ssa-st-pictorial": SSC_AL_ST_PICTORIAL_NOTE,
};

export const SSC_AL_ST_SLUGS = Object.keys(SSC_AL_ST_NOTES);
