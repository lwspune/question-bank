import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_PK_MM_LEVERS_NOTE } from "./levers";
import { UCEED_PK_MM_GEARS_NOTE } from "./gears";
import { UCEED_PK_MM_LINKAGES_NOTE } from "./linkages";
import { UCEED_PK_MM_MOTION_NOTE } from "./motion";

export { UCEED_PK_MM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-practical-knowledge/mechanisms-and-machines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uck-mm-` here and `uckmm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/practical-and-scientific-knowledge/mechanisms-and-machines.ts). Order matches `subtopicOrder`.
 */
export const UCEED_PK_MM_NOTES: Record<string, SubtopicNote> = {
  "uck-mm-levers": UCEED_PK_MM_LEVERS_NOTE,
  "uck-mm-gears": UCEED_PK_MM_GEARS_NOTE,
  "uck-mm-linkages": UCEED_PK_MM_LINKAGES_NOTE,
  "uck-mm-motion": UCEED_PK_MM_MOTION_NOTE,
};

export const UCEED_PK_MM_SLUGS = Object.keys(UCEED_PK_MM_NOTES);
