import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_IN_SIMPLE_NOTE } from "./simple";
import { RRB_IN_COMPOUND_NOTE } from "./compound";
import { RRB_IN_SHARING_NOTE } from "./sharing";

export { RRB_INTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-in-` here and `rrbin-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/interest.ts). Order matches `subtopicOrder`.
 */
export const RRB_INTEREST_NOTES: Record<string, SubtopicNote> = {
  "rrb-in-simple": RRB_IN_SIMPLE_NOTE,
  "rrb-in-compound": RRB_IN_COMPOUND_NOTE,
  "rrb-in-sharing": RRB_IN_SHARING_NOTE,
};

export const RRB_INTEREST_SLUGS = Object.keys(RRB_INTEREST_NOTES);
