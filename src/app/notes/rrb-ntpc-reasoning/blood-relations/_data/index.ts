import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RBR_DIRECT_NOTE } from "./direct";
import { RRB_RBR_CODED_NOTE } from "./coded";
import { RRB_RBR_MARRIAGE_NOTE } from "./marriage";

export { RRB_BLOOD_RELATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/blood-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rbr-` here and `rrbrbr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/blood-relations.ts). Order matches `subtopicOrder`.
 */
export const RRB_BLOOD_RELATIONS_NOTES: Record<string, SubtopicNote> = {
  "rrb-rbr-direct": RRB_RBR_DIRECT_NOTE,
  "rrb-rbr-coded": RRB_RBR_CODED_NOTE,
  "rrb-rbr-marriage": RRB_RBR_MARRIAGE_NOTE,
};

export const RRB_BLOOD_RELATIONS_SLUGS = Object.keys(RRB_BLOOD_RELATIONS_NOTES);
