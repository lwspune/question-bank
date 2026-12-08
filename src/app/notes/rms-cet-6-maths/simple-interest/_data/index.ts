import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_IT_INTEREST_NOTE } from "./interest";

export { RMS6_INTEREST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/simple-interest/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-it-` here and `rms6it-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/simple-interest.ts). Order matches `subtopicOrder`.
 */
export const RMS6_INTEREST_NOTES: Record<string, SubtopicNote> = {
  "rms6-it-interest": RMS6_IT_INTEREST_NOTE,
};

export const RMS6_INTEREST_SLUGS = Object.keys(RMS6_INTEREST_NOTES);
