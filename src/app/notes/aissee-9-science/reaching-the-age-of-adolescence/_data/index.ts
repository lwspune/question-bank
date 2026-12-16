import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_AD_PUBERTY_NOTE } from "./puberty";

export { AIS9_SCADOLESCENCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/reaching-the-age-of-adolescence/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ad-` here and `ais9ad-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/reaching-the-age-of-adolescence.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCADOLESCENCE_NOTES: Record<string, SubtopicNote> = {
  "ais9-ad-puberty": AIS9_AD_PUBERTY_NOTE,
};

export const AIS9_SCADOLESCENCE_SLUGS = Object.keys(AIS9_SCADOLESCENCE_NOTES);
