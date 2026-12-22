import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RCD_SENTENCES_NOTE } from "./sentences";
import { RRU_RCD_SYMBOLS_NOTE } from "./symbols";
import { RRU_RCD_POSITIONS_NOTE } from "./positions";

export { RRU_CODING_DECODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-rcd-` here and `rrurcd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const RRU_CODING_DECODING_NOTES: Record<string, SubtopicNote> = {
  "rru-rcd-sentences": RRU_RCD_SENTENCES_NOTE,
  "rru-rcd-symbols": RRU_RCD_SYMBOLS_NOTE,
  "rru-rcd-positions": RRU_RCD_POSITIONS_NOTE,
};

export const RRU_CODING_DECODING_SLUGS = Object.keys(RRU_CODING_DECODING_NOTES);
