import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_XIE_PLANNING_NOTE } from "./planning";
import { RRU_XIE_AGRICULTURE_NOTE } from "./agriculture";

export { RRU_INDIAN_ECONOMY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-economics/indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-xie-` here and `rruxie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/indian-economy.ts). Order matches `subtopicOrder`.
 */
export const RRU_INDIAN_ECONOMY_NOTES: Record<string, SubtopicNote> = {
  "rru-xie-planning": RRU_XIE_PLANNING_NOTE,
  "rru-xie-agriculture": RRU_XIE_AGRICULTURE_NOTE,
};

export const RRU_INDIAN_ECONOMY_SLUGS = Object.keys(RRU_INDIAN_ECONOMY_NOTES);
