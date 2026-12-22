import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CF_HISTORY_NOTE } from "./history";
import { RRU_CF_FEATURES_NOTE } from "./features";
import { RRU_CF_TERMS_NOTE } from "./terms";

export { RRU_COMPUTER_FUNDAMENTALS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-computer/computer-fundamentals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-cf-` here and `rrucf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/computer-fundamentals.ts). Order matches `subtopicOrder`.
 */
export const RRU_COMPUTER_FUNDAMENTALS_NOTES: Record<string, SubtopicNote> = {
  "rru-cf-history": RRU_CF_HISTORY_NOTE,
  "rru-cf-features": RRU_CF_FEATURES_NOTE,
  "rru-cf-terms": RRU_CF_TERMS_NOTE,
};

export const RRU_COMPUTER_FUNDAMENTALS_SLUGS = Object.keys(RRU_COMPUTER_FUNDAMENTALS_NOTES);
