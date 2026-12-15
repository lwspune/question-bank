import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_PK_PH_EXPOSURE_NOTE } from "./exposure";
import { UCEED_PK_PH_CAMERAS_NOTE } from "./cameras";

export { UCEED_PK_PH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-practical-knowledge/photography-and-cameras/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uck-ph-` here and `uckph-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/practical-and-scientific-knowledge/photography-and-cameras.ts). Order matches `subtopicOrder`.
 */
export const UCEED_PK_PH_NOTES: Record<string, SubtopicNote> = {
  "uck-ph-exposure": UCEED_PK_PH_EXPOSURE_NOTE,
  "uck-ph-cameras": UCEED_PK_PH_CAMERAS_NOTE,
};

export const UCEED_PK_PH_SLUGS = Object.keys(UCEED_PK_PH_NOTES);
