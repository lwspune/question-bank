import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_CL_WORDS_NOTE } from "./words";
import { RMS6_CL_FIGURES_NOTE } from "./figures";

export { RMS6_CLASSIFICATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/classification/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-cl-` here and `rms6cl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/classification.ts). Order matches `subtopicOrder`.
 */
export const RMS6_CLASSIFICATION_NOTES: Record<string, SubtopicNote> = {
  "rms6-cl-words": RMS6_CL_WORDS_NOTE,
  "rms6-cl-figures": RMS6_CL_FIGURES_NOTE,
};

export const RMS6_CLASSIFICATION_SLUGS = Object.keys(RMS6_CLASSIFICATION_NOTES);
