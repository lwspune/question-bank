import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_OD_OO_ODD_ONE_NOTE } from "./odd-one";

export { UCEED_OD_OO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-design-sensitivity/odd-one-out-and-classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uco-oo-` here and `ucooo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/observation-and-design-sensitivity/odd-one-out-and-classification.ts). Order matches `subtopicOrder`.
 */
export const UCEED_OD_OO_NOTES: Record<string, SubtopicNote> = {
  "uco-oo-odd-one": UCEED_OD_OO_ODD_ONE_NOTE,
};

export const UCEED_OD_OO_SLUGS = Object.keys(UCEED_OD_OO_NOTES);
