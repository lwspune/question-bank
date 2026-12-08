import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_FA_FACTORS_NOTE } from "./factors";

export { RMS9_FACTORS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/factorisation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-fa-` here and `rms9fa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/factorisation.ts). Order matches `subtopicOrder`.
 */
export const RMS9_FACTORS_NOTES: Record<string, SubtopicNote> = {
  "rms9-fa-factors": RMS9_FA_FACTORS_NOTE,
};

export const RMS9_FACTORS_SLUGS = Object.keys(RMS9_FACTORS_NOTES);
