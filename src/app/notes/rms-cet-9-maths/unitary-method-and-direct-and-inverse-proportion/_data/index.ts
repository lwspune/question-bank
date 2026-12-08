import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_UM_PROPORTION_NOTE } from "./proportion";

export { RMS9_PROPORTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/unitary-method-and-direct-and-inverse-proportion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-um-` here and `rms9um-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/unitary-method-and-direct-and-inverse-proportion.ts). Order matches `subtopicOrder`.
 */
export const RMS9_PROPORTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-um-proportion": RMS9_UM_PROPORTION_NOTE,
};

export const RMS9_PROPORTION_SLUGS = Object.keys(RMS9_PROPORTION_NOTES);
