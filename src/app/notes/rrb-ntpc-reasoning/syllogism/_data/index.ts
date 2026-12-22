import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RSY_ALLSOME_NOTE } from "./allsome";
import { RRB_RSY_NEGATIVE_NOTE } from "./negative";

export { RRB_SYLLOGISM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/syllogism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rsy-` here and `rrbrsy-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/syllogism.ts). Order matches `subtopicOrder`.
 */
export const RRB_SYLLOGISM_NOTES: Record<string, SubtopicNote> = {
  "rrb-rsy-allsome": RRB_RSY_ALLSOME_NOTE,
  "rrb-rsy-negative": RRB_RSY_NEGATIVE_NOTE,
};

export const RRB_SYLLOGISM_SLUGS = Object.keys(RRB_SYLLOGISM_NOTES);
