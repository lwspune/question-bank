import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_FP_FORCE_NOTE } from "./force";

export { RMS9_FORCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/force-and-pressure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-fp-` here and `rms9fp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/force-and-pressure.ts). Order matches `subtopicOrder`.
 */
export const RMS9_FORCE_NOTES: Record<string, SubtopicNote> = {
  "rms9-fp-force": RMS9_FP_FORCE_NOTE,
};

export const RMS9_FORCE_SLUGS = Object.keys(RMS9_FORCE_NOTES);
