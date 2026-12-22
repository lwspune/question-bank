import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RBR_DIRECT_NOTE } from "./direct";
import { RRU_RBR_CODED_NOTE } from "./coded";
import { RRU_RBR_INLAW_NOTE } from "./inlaw";

export { RRU_BLOOD_RELATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/blood-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rbr-` here and `rrurbr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/blood-relations.ts). Order matches `subtopicOrder`.
 */
export const RRU_BLOOD_RELATIONS_NOTES: Record<string, SubtopicNote> = {
  "rru-rbr-direct": RRU_RBR_DIRECT_NOTE,
  "rru-rbr-coded": RRU_RBR_CODED_NOTE,
  "rru-rbr-inlaw": RRU_RBR_INLAW_NOTE,
};

export const RRU_BLOOD_RELATIONS_SLUGS = Object.keys(RRU_BLOOD_RELATIONS_NOTES);
