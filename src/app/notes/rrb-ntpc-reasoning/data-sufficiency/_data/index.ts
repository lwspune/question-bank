import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RDS_CHAINS_NOTE } from "./chains";
import { RRB_RDS_PLACES_NOTE } from "./places";

export { RRB_DATA_SUFFICIENCY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/data-sufficiency/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rds-` here and `rrbrds-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/data-sufficiency.ts). Order matches `subtopicOrder`.
 */
export const RRB_DATA_SUFFICIENCY_NOTES: Record<string, SubtopicNote> = {
  "rrb-rds-chains": RRB_RDS_CHAINS_NOTE,
  "rrb-rds-places": RRB_RDS_PLACES_NOTE,
};

export const RRB_DATA_SUFFICIENCY_SLUGS = Object.keys(RRB_DATA_SUFFICIENCY_NOTES);
