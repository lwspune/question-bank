import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_AL_CS_NUMBERS_NOTE } from "./numbers";
import { UCEED_AL_CS_CODES_NOTE } from "./codes";
import { UCEED_AL_CS_FIGURES_NOTE } from "./figures";

export { UCEED_AL_CS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-reasoning/codes-and-series/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uca-cs-` here and `ucacs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/analytical-and-logical-reasoning/codes-and-series.ts). Order matches `subtopicOrder`.
 */
export const UCEED_AL_CS_NOTES: Record<string, SubtopicNote> = {
  "uca-cs-numbers": UCEED_AL_CS_NUMBERS_NOTE,
  "uca-cs-codes": UCEED_AL_CS_CODES_NOTE,
  "uca-cs-figures": UCEED_AL_CS_FIGURES_NOTE,
};

export const UCEED_AL_CS_SLUGS = Object.keys(UCEED_AL_CS_NOTES);
