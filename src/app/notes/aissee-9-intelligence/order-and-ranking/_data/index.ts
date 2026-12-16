import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_OR_RANKS_NOTE } from "./ranks";
import { AIS9_OR_SEATING_NOTE } from "./seating";

export { AIS9_INRANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/order-and-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-or-` here and `ais9or-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/order-and-ranking.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INRANKING_NOTES: Record<string, SubtopicNote> = {
  "ais9-or-ranks": AIS9_OR_RANKS_NOTE,
  "ais9-or-seating": AIS9_OR_SEATING_NOTE,
};

export const AIS9_INRANKING_SLUGS = Object.keys(AIS9_INRANKING_NOTES);
