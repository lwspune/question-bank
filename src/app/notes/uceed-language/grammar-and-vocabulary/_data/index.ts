import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_LA_GV_WORDS_NOTE } from "./words";
import { UCEED_LA_GV_USAGE_NOTE } from "./usage";

export { UCEED_LA_GV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-language/grammar-and-vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucl-gv-` here and `uclgv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/language/grammar-and-vocabulary.ts). Order matches `subtopicOrder`.
 */
export const UCEED_LA_GV_NOTES: Record<string, SubtopicNote> = {
  "ucl-gv-words": UCEED_LA_GV_WORDS_NOTE,
  "ucl-gv-usage": UCEED_LA_GV_USAGE_NOTE,
};

export const UCEED_LA_GV_SLUGS = Object.keys(UCEED_LA_GV_NOTES);
