import type { SubtopicNote } from "@/app/notes/_types";
import { UP_MA_AD_RATE_NOTE } from "./rate";
import { UP_MA_AD_INCREASING_NOTE } from "./increasing";
import { UP_MA_AD_TANGENTS_NOTE } from "./tangents";
import { UP_MA_AD_MAXIMA_NOTE } from "./maxima";

export { UP_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upm-ad-` here and `upmad-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "upm-ad-rate": UP_MA_AD_RATE_NOTE,
  "upm-ad-increasing": UP_MA_AD_INCREASING_NOTE,
  "upm-ad-tangents": UP_MA_AD_TANGENTS_NOTE,
  "upm-ad-maxima": UP_MA_AD_MAXIMA_NOTE,
};

export const UP_MA_AD_SLUGS = Object.keys(UP_MA_AD_NOTES);
