import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_AL_LD_STATEMENTS_NOTE } from "./statements";
import { UCEED_AL_LD_ARRANGEMENTS_NOTE } from "./arrangements";
import { UCEED_AL_LD_COUNTING_NOTE } from "./counting";

export { UCEED_AL_LD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-reasoning/logical-deduction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uca-ld-` here and `ucald-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/analytical-and-logical-reasoning/logical-deduction.ts). Order matches `subtopicOrder`.
 */
export const UCEED_AL_LD_NOTES: Record<string, SubtopicNote> = {
  "uca-ld-statements": UCEED_AL_LD_STATEMENTS_NOTE,
  "uca-ld-arrangements": UCEED_AL_LD_ARRANGEMENTS_NOTE,
  "uca-ld-counting": UCEED_AL_LD_COUNTING_NOTE,
};

export const UCEED_AL_LD_SLUGS = Object.keys(UCEED_AL_LD_NOTES);
