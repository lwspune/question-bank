import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_ES_BL_LOGOS_NOTE } from "./logos";

export { UCEED_ES_BL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-environment-society/brands-logos-and-symbols/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uce-bl-` here and `ucebl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/environment-and-society/brands-logos-and-symbols.ts). Order matches `subtopicOrder`.
 */
export const UCEED_ES_BL_NOTES: Record<string, SubtopicNote> = {
  "uce-bl-logos": UCEED_ES_BL_LOGOS_NOTE,
};

export const UCEED_ES_BL_SLUGS = Object.keys(UCEED_ES_BL_NOTES);
