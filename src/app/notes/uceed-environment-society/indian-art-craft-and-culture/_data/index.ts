import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_ES_IA_PAINTING_NOTE } from "./painting";
import { UCEED_ES_IA_CRAFTS_NOTE } from "./crafts";
import { UCEED_ES_IA_MUSIC_NOTE } from "./music";

export { UCEED_ES_IA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-environment-society/indian-art-craft-and-culture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uce-ia-` here and `uceia-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/environment-and-society/indian-art-craft-and-culture.ts). Order matches `subtopicOrder`.
 */
export const UCEED_ES_IA_NOTES: Record<string, SubtopicNote> = {
  "uce-ia-painting": UCEED_ES_IA_PAINTING_NOTE,
  "uce-ia-crafts": UCEED_ES_IA_CRAFTS_NOTE,
  "uce-ia-music": UCEED_ES_IA_MUSIC_NOTE,
};

export const UCEED_ES_IA_SLUGS = Object.keys(UCEED_ES_IA_NOTES);
