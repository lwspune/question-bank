import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_AI_BINOMIAL_NOTE } from "./binomial";
import { RRB_AI_POWERS_NOTE } from "./powers";
import { RRB_AI_THREE_NOTE } from "./three";

export { RRB_ALGEBRAIC_IDENTITIES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/algebraic-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-ai-` here and `rrbai-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/algebraic-identities.ts). Order matches `subtopicOrder`.
 */
export const RRB_ALGEBRAIC_IDENTITIES_NOTES: Record<string, SubtopicNote> = {
  "rrb-ai-binomial": RRB_AI_BINOMIAL_NOTE,
  "rrb-ai-powers": RRB_AI_POWERS_NOTE,
  "rrb-ai-three": RRB_AI_THREE_NOTE,
};

export const RRB_ALGEBRAIC_IDENTITIES_SLUGS = Object.keys(RRB_ALGEBRAIC_IDENTITIES_NOTES);
