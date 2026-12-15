import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_ES_CG_GEOGRAPHY_NOTE } from "./geography";
import { UCEED_ES_CG_ENVIRONMENT_NOTE } from "./environment";
import { UCEED_ES_CG_AWARENESS_NOTE } from "./awareness";

export { UCEED_ES_CG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-environment-society/civic-and-general-awareness/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uce-cg-` here and `ucecg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/environment-and-society/civic-and-general-awareness.ts). Order matches `subtopicOrder`.
 */
export const UCEED_ES_CG_NOTES: Record<string, SubtopicNote> = {
  "uce-cg-geography": UCEED_ES_CG_GEOGRAPHY_NOTE,
  "uce-cg-environment": UCEED_ES_CG_ENVIRONMENT_NOTE,
  "uce-cg-awareness": UCEED_ES_CG_AWARENESS_NOTE,
};

export const UCEED_ES_CG_SLUGS = Object.keys(UCEED_ES_CG_NOTES);
