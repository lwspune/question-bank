import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_RN_RATIONAL_NOTE } from "./rational";

export { RMS9_RATIONAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/rational-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-rn-` here and `rms9rn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/rational-numbers.ts). Order matches `subtopicOrder`.
 */
export const RMS9_RATIONAL_NOTES: Record<string, SubtopicNote> = {
  "rms9-rn-rational": RMS9_RN_RATIONAL_NOTE,
};

export const RMS9_RATIONAL_SLUGS = Object.keys(RMS9_RATIONAL_NOTES);
