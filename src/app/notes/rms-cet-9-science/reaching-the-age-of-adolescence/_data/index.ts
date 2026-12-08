import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_AD_PUBERTY_NOTE } from "./puberty";

export { RMS9_ADOLESCENCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/reaching-the-age-of-adolescence/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ad-` here and `rms9ad-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/reaching-the-age-of-adolescence.ts). Order matches `subtopicOrder`.
 */
export const RMS9_ADOLESCENCE_NOTES: Record<string, SubtopicNote> = {
  "rms9-ad-puberty": RMS9_AD_PUBERTY_NOTE,
};

export const RMS9_ADOLESCENCE_SLUGS = Object.keys(RMS9_ADOLESCENCE_NOTES);
