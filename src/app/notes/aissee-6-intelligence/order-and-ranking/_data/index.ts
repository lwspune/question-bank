import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_OR_ORDER_NOTE } from "./order";

export { AIS6_ORDER_RANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-intelligence/order-and-ranking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-or-` here and `ais6or-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/order-and-ranking.ts). Order matches `subtopicOrder`.
 */
export const AIS6_ORDER_RANKING_NOTES: Record<string, SubtopicNote> = {
  "ais6-or-order": AIS6_OR_ORDER_NOTE,
};

export const AIS6_ORDER_RANKING_SLUGS = Object.keys(AIS6_ORDER_RANKING_NOTES);
