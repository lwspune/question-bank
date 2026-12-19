import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_AD_RATE_NOTE } from "./rate";
import { BH_MA_AD_INCREASING_NOTE } from "./increasing";
import { BH_MA_AD_TANGENTS_NOTE } from "./tangents";

export { BH_MA_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-ad-` here and `bhmad-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_AD_NOTES: Record<string, SubtopicNote> = {
  "bhm-ad-rate": BH_MA_AD_RATE_NOTE,
  "bhm-ad-increasing": BH_MA_AD_INCREASING_NOTE,
  "bhm-ad-tangents": BH_MA_AD_TANGENTS_NOTE,
};

export const BH_MA_AD_SLUGS = Object.keys(BH_MA_AD_NOTES);
