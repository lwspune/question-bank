import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_PL_PROFIT_NOTE } from "./profit";

export { RMS6_PROFIT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/profit-and-loss/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-pl-` here and `rms6pl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/profit-and-loss.ts). Order matches `subtopicOrder`.
 */
export const RMS6_PROFIT_NOTES: Record<string, SubtopicNote> = {
  "rms6-pl-profit": RMS6_PL_PROFIT_NOTE,
};

export const RMS6_PROFIT_SLUGS = Object.keys(RMS6_PROFIT_NOTES);
