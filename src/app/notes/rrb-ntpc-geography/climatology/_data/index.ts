import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GCL_ATMOSPHERE_NOTE } from "./atmosphere";
import { RRB_GCL_ZONES_NOTE } from "./zones";

export { RRB_CLIMATOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-geography/climatology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-gcl-` here and `rrbgcl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/climatology.ts). Order matches `subtopicOrder`.
 */
export const RRB_CLIMATOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rrb-gcl-atmosphere": RRB_GCL_ATMOSPHERE_NOTE,
  "rrb-gcl-zones": RRB_GCL_ZONES_NOTE,
};

export const RRB_CLIMATOLOGY_SLUGS = Object.keys(RRB_CLIMATOLOGY_NOTES);
