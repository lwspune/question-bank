import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GCL_CLIMATE_NOTE } from "./climate";

export { RRU_CLIMATOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-geography/climatology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-gcl-` here and `rrugcl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/climatology.ts). Order matches `subtopicOrder`.
 */
export const RRU_CLIMATOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rru-gcl-climate": RRU_GCL_CLIMATE_NOTE,
};

export const RRU_CLIMATOLOGY_SLUGS = Object.keys(RRU_CLIMATOLOGY_NOTES);
