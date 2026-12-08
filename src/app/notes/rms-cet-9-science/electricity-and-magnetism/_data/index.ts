import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_EM_CURRENT_NOTE } from "./current";

export { RMS9_ELECTRICITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/electricity-and-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-em-` here and `rms9em-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/electricity-and-magnetism.ts). Order matches `subtopicOrder`.
 */
export const RMS9_ELECTRICITY_NOTES: Record<string, SubtopicNote> = {
  "rms9-em-current": RMS9_EM_CURRENT_NOTE,
};

export const RMS9_ELECTRICITY_SLUGS = Object.keys(RMS9_ELECTRICITY_NOTES);
