import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_RCD_SHARED_NOTE } from "./shared";
import { RRB_RCD_LEFTOVER_NOTE } from "./leftover";
import { RRB_RCD_RULES_NOTE } from "./rules";

export { RRB_CODING_DECODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-reasoning/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-rcd-` here and `rrbrcd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const RRB_CODING_DECODING_NOTES: Record<string, SubtopicNote> = {
  "rrb-rcd-shared": RRB_RCD_SHARED_NOTE,
  "rrb-rcd-leftover": RRB_RCD_LEFTOVER_NOTE,
  "rrb-rcd-rules": RRB_RCD_RULES_NOTE,
};

export const RRB_CODING_DECODING_SLUGS = Object.keys(RRB_CODING_DECODING_NOTES);
