import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_RC_PASSAGE_NOTE } from "./passage";

export { RMS6_READING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-english/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-rc-` here and `rms6rc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/reading-comprehension.ts). Order matches `subtopicOrder`.
 */
export const RMS6_READING_NOTES: Record<string, SubtopicNote> = {
  "rms6-rc-passage": RMS6_RC_PASSAGE_NOTE,
};

export const RMS6_READING_SLUGS = Object.keys(RMS6_READING_NOTES);
