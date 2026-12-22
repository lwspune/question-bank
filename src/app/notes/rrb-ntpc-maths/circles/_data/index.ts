import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_CI_LENGTHS_NOTE } from "./lengths";
import { RRB_CI_ANGLES_NOTE } from "./angles";

export { RRB_CIRCLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ci-` here and `rrbci-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/circles.ts). Order matches `subtopicOrder`.
 */
export const RRB_CIRCLES_NOTES: Record<string, SubtopicNote> = {
  "rrb-ci-lengths": RRB_CI_LENGTHS_NOTE,
  "rrb-ci-angles": RRB_CI_ANGLES_NOTE,
};

export const RRB_CIRCLES_SLUGS = Object.keys(RRB_CIRCLES_NOTES);
