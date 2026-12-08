import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SJ_JUSTICE_NOTE } from "./justice";

export { RMS9_JUSTICE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/society-and-social-justice/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-sj-` here and `rms9sj-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/society-and-social-justice.ts). Order matches `subtopicOrder`.
 */
export const RMS9_JUSTICE_NOTES: Record<string, SubtopicNote> = {
  "rms9-sj-justice": RMS9_SJ_JUSTICE_NOTE,
};

export const RMS9_JUSTICE_SLUGS = Object.keys(RMS9_JUSTICE_NOTES);
