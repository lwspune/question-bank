import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_PL_PROFIT_NOTE } from "./profit";

export { RMS9_PROFIT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/profit-loss-and-discount/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-pl-` here and `rms9pl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/profit-loss-and-discount.ts). Order matches `subtopicOrder`.
 */
export const RMS9_PROFIT_NOTES: Record<string, SubtopicNote> = {
  "rms9-pl-profit": RMS9_PL_PROFIT_NOTE,
};

export const RMS9_PROFIT_SLUGS = Object.keys(RMS9_PROFIT_NOTES);
