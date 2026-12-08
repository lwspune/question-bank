import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_SA_ORDER_NOTE } from "./order";

export { RMS6_ARRANGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-english/sentence-arrangement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-sa-` here and `rms6sa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/sentence-arrangement.ts). Order matches `subtopicOrder`.
 */
export const RMS6_ARRANGE_NOTES: Record<string, SubtopicNote> = {
  "rms6-sa-order": RMS6_SA_ORDER_NOTE,
};

export const RMS6_ARRANGE_SLUGS = Object.keys(RMS6_ARRANGE_NOTES);
