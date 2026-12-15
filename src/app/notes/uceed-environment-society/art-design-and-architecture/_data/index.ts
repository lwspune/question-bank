import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_ES_AD_ARTISTS_NOTE } from "./artists";
import { UCEED_ES_AD_ARCHITECTURE_NOTE } from "./architecture";
import { UCEED_ES_AD_TECHNIQUES_NOTE } from "./techniques";

export { UCEED_ES_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-environment-society/art-design-and-architecture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uce-ad-` here and `ucead-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/environment-and-society/art-design-and-architecture.ts). Order matches `subtopicOrder`.
 */
export const UCEED_ES_AD_NOTES: Record<string, SubtopicNote> = {
  "uce-ad-artists": UCEED_ES_AD_ARTISTS_NOTE,
  "uce-ad-architecture": UCEED_ES_AD_ARCHITECTURE_NOTE,
  "uce-ad-techniques": UCEED_ES_AD_TECHNIQUES_NOTE,
};

export const UCEED_ES_AD_SLUGS = Object.keys(UCEED_ES_AD_NOTES);
