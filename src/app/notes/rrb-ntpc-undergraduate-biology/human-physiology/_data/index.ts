import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_BHP_FOOD_NOTE } from "./food";
import { RRU_BHP_BODY_NOTE } from "./body";

export { RRU_HUMAN_PHYSIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-biology/human-physiology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-bhp-` here and `rrubhp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/human-physiology.ts). Order matches `subtopicOrder`.
 */
export const RRU_HUMAN_PHYSIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rru-bhp-food": RRU_BHP_FOOD_NOTE,
  "rru-bhp-body": RRU_BHP_BODY_NOTE,
};

export const RRU_HUMAN_PHYSIOLOGY_SLUGS = Object.keys(RRU_HUMAN_PHYSIOLOGY_NOTES);
