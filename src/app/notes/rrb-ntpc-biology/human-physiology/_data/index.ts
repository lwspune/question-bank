import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_BHP_BODY_NOTE } from "./body";

export { RRB_HUMAN_PHYSIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-biology/human-physiology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-bhp-` here and `rrbbhp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/human-physiology.ts). Order matches `subtopicOrder`.
 */
export const RRB_HUMAN_PHYSIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rrb-bhp-body": RRB_BHP_BODY_NOTE,
};

export const RRB_HUMAN_PHYSIOLOGY_SLUGS = Object.keys(RRB_HUMAN_PHYSIOLOGY_NOTES);
