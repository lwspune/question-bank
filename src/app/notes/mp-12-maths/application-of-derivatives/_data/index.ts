import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_AD_RATE_NOTE } from "./rate";
import { MP_MA_AD_INCREASING_NOTE } from "./increasing";
import { MP_MA_AD_MAXIMA_NOTE } from "./maxima";

export { MP_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-ad-` here and `mpmad-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "mpm-ad-rate": MP_MA_AD_RATE_NOTE,
  "mpm-ad-increasing": MP_MA_AD_INCREASING_NOTE,
  "mpm-ad-maxima": MP_MA_AD_MAXIMA_NOTE,
};

export const MP_MA_AD_SLUGS = Object.keys(MP_MA_AD_NOTES);
