import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_TR_ANGLES_NOTE } from "./angles";
import { RRB_TR_SIMILAR_NOTE } from "./similar";

export { RRB_TRIANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-tr-` here and `rrbtr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/triangles.ts). Order matches `subtopicOrder`.
 */
export const RRB_TRIANGLES_NOTES: Record<string, SubtopicNote> = {
  "rrb-tr-angles": RRB_TR_ANGLES_NOTE,
  "rrb-tr-similar": RRB_TR_SIMILAR_NOTE,
};

export const RRB_TRIANGLES_SLUGS = Object.keys(RRB_TRIANGLES_NOTES);
