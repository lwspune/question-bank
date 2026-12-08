import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_NM_FREEDOM_NOTE } from "./freedom";

export { RMS9_NATIONAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/social-reform-and-the-national-movement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-nm-` here and `rms9nm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/social-reform-and-the-national-movement.ts). Order matches `subtopicOrder`.
 */
export const RMS9_NATIONAL_NOTES: Record<string, SubtopicNote> = {
  "rms9-nm-freedom": RMS9_NM_FREEDOM_NOTE,
};

export const RMS9_NATIONAL_SLUGS = Object.keys(RMS9_NATIONAL_NOTES);
