import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_NS_NUMBERS_NOTE } from "./numbers";

export { RMS9_NUMBERS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ns-` here and `rms9ns-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/number-system.ts). Order matches `subtopicOrder`.
 */
export const RMS9_NUMBERS_NOTES: Record<string, SubtopicNote> = {
  "rms9-ns-numbers": RMS9_NS_NUMBERS_NOTE,
};

export const RMS9_NUMBERS_SLUGS = Object.keys(RMS9_NUMBERS_NOTES);
