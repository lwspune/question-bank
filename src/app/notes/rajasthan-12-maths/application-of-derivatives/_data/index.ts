import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_MA_AD_RATE_NOTE } from "./rate";
import { RJ_MA_AD_INCREASING_NOTE } from "./increasing";
import { RJ_MA_AD_TANGENTS_NOTE } from "./tangents";
import { RJ_MA_AD_MAXIMA_NOTE } from "./maxima";

export { RJ_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjm-ad-` here and `rjmad-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "rjm-ad-rate": RJ_MA_AD_RATE_NOTE,
  "rjm-ad-increasing": RJ_MA_AD_INCREASING_NOTE,
  "rjm-ad-tangents": RJ_MA_AD_TANGENTS_NOTE,
  "rjm-ad-maxima": RJ_MA_AD_MAXIMA_NOTE,
};

export const RJ_MA_AD_SLUGS = Object.keys(RJ_MA_AD_NOTES);
