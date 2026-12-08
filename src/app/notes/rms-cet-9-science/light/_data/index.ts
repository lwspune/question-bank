import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_LI_LIGHT_NOTE } from "./light";

export { RMS9_LIGHT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/light/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-li-` here and `rms9li-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/light.ts). Order matches `subtopicOrder`.
 */
export const RMS9_LIGHT_NOTES: Record<string, SubtopicNote> = {
  "rms9-li-light": RMS9_LI_LIGHT_NOTE,
};

export const RMS9_LIGHT_SLUGS = Object.keys(RMS9_LIGHT_NOTES);
