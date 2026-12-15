import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_RC_FACTS_NOTE } from "./facts";
import { MPSCS_RC_SETS_NOTE } from "./sets";
import { MPSCS_RC_NOT_NOTE } from "./not";
import { MPSCS_RC_REASONS_NOTE } from "./reasons";
import { MPSCS_RC_IDEAS_NOTE } from "./ideas";
import { MPSCS_RC_ORDER_NOTE } from "./order";

export { MPSCS_READING_COMPREHENSION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-comprehension/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-rc-` here and `mpscsrc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/reading-comprehension.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_READING_COMPREHENSION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-rc-facts": MPSCS_RC_FACTS_NOTE,
  "mpscs-rc-sets": MPSCS_RC_SETS_NOTE,
  "mpscs-rc-not": MPSCS_RC_NOT_NOTE,
  "mpscs-rc-reasons": MPSCS_RC_REASONS_NOTE,
  "mpscs-rc-ideas": MPSCS_RC_IDEAS_NOTE,
  "mpscs-rc-order": MPSCS_RC_ORDER_NOTE,
};

export const MPSCS_READING_COMPREHENSION_SLUGS = Object.keys(MPSCS_READING_COMPREHENSION_NOTES);
