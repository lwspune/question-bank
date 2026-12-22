import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RCD_SENTENCES_NOTE } from "./sentences";
import { CHSL_RCD_SYMBOLS_NOTE } from "./symbols";
import { CHSL_RCD_SHIFTS_NOTE } from "./shifts";
import { CHSL_RCD_REVERSAL_NOTE } from "./reversal";

export { CHSL_CODING_DECODING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/coding-decoding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rcd-` here and `chslrcd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/coding-decoding.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CODING_DECODING_NOTES: Record<string, SubtopicNote> = {
  "chsl-rcd-sentences": CHSL_RCD_SENTENCES_NOTE,
  "chsl-rcd-symbols": CHSL_RCD_SYMBOLS_NOTE,
  "chsl-rcd-shifts": CHSL_RCD_SHIFTS_NOTE,
  "chsl-rcd-reversal": CHSL_RCD_REVERSAL_NOTE,
};

export const CHSL_CODING_DECODING_SLUGS = Object.keys(CHSL_CODING_DECODING_NOTES);
