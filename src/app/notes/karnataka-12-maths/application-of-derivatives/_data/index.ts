import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_AD_RATE_NOTE } from "./rate";
import { KA_MA_AD_INCREASING_NOTE } from "./increasing";
import { KA_MA_AD_MAXIMA_NOTE } from "./maxima";
import { KA_MA_AD_ABSOLUTE_NOTE } from "./absolute";

export { KA_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-ad-` here and `kamad-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "kam-ad-rate": KA_MA_AD_RATE_NOTE,
  "kam-ad-increasing": KA_MA_AD_INCREASING_NOTE,
  "kam-ad-maxima": KA_MA_AD_MAXIMA_NOTE,
  "kam-ad-absolute": KA_MA_AD_ABSOLUTE_NOTE,
};

export const KA_MA_AD_SLUGS = Object.keys(KA_MA_AD_NOTES);
