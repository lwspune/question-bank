import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_RA_REPRODUCTION_NOTE } from "./reproduction";

export { RMS9_REPRODUCTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/reproduction-in-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ra-` here and `rms9ra-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/reproduction-in-animals.ts). Order matches `subtopicOrder`.
 */
export const RMS9_REPRODUCTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-ra-reproduction": RMS9_RA_REPRODUCTION_NOTE,
};

export const RMS9_REPRODUCTION_SLUGS = Object.keys(RMS9_REPRODUCTION_NOTES);
