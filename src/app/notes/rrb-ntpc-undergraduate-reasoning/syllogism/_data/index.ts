import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RSY_CHAIN_NOTE } from "./chain";
import { RRU_RSY_NEGATIVE_NOTE } from "./negative";
import { RRU_RSY_NOLINK_NOTE } from "./nolink";

export { RRU_SYLLOGISM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/syllogism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rsy-` here and `rrursy-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/syllogism.ts). Order matches `subtopicOrder`.
 */
export const RRU_SYLLOGISM_NOTES: Record<string, SubtopicNote> = {
  "rru-rsy-chain": RRU_RSY_CHAIN_NOTE,
  "rru-rsy-negative": RRU_RSY_NEGATIVE_NOTE,
  "rru-rsy-nolink": RRU_RSY_NOLINK_NOTE,
};

export const RRU_SYLLOGISM_SLUGS = Object.keys(RRU_SYLLOGISM_NOTES);
