import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_PK_EO_ERGONOMICS_NOTE } from "./ergonomics";
import { UCEED_PK_EO_USABILITY_NOTE } from "./usability";
import { UCEED_PK_EO_HOUSEHOLD_NOTE } from "./household";

export { UCEED_PK_EO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-practical-knowledge/everyday-objects-and-systems/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uck-eo-` here and `uckeo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/practical-and-scientific-knowledge/everyday-objects-and-systems.ts). Order matches `subtopicOrder`.
 */
export const UCEED_PK_EO_NOTES: Record<string, SubtopicNote> = {
  "uck-eo-ergonomics": UCEED_PK_EO_ERGONOMICS_NOTE,
  "uck-eo-usability": UCEED_PK_EO_USABILITY_NOTE,
  "uck-eo-household": UCEED_PK_EO_HOUSEHOLD_NOTE,
};

export const UCEED_PK_EO_SLUGS = Object.keys(UCEED_PK_EO_NOTES);
