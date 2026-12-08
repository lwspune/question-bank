import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_HV_SHABDKOSH_NOTE } from "./shabdkosh";

export { RMS9_HINDI_VOCABULARY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-hindi/vocabulary/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-hv-` here and `rms9hv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/hindi-vocabulary.ts). Order matches `subtopicOrder`.
 */
export const RMS9_HINDI_VOCABULARY_NOTES: Record<string, SubtopicNote> = {
  "rms9-hv-shabdkosh": RMS9_HV_SHABDKOSH_NOTE,
};

export const RMS9_HINDI_VOCABULARY_SLUGS = Object.keys(RMS9_HINDI_VOCABULARY_NOTES);
