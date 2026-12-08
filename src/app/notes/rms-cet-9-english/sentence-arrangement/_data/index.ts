import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SA_ARRANGE_NOTE } from "./arrange";

export { RMS9_ARRANGEMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-english/sentence-arrangement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-sa-` here and `rms9sa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/sentence-arrangement.ts). Order matches `subtopicOrder`.
 */
export const RMS9_ARRANGEMENT_NOTES: Record<string, SubtopicNote> = {
  "rms9-sa-arrange": RMS9_SA_ARRANGE_NOTE,
};

export const RMS9_ARRANGEMENT_SLUGS = Object.keys(RMS9_ARRANGEMENT_NOTES);
