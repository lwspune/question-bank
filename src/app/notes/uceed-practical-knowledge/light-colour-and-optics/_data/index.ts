import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_PK_LC_COLOUR_NOTE } from "./colour";
import { UCEED_PK_LC_SHADOWS_NOTE } from "./shadows";
import { UCEED_PK_LC_OPTICS_NOTE } from "./optics";

export { UCEED_PK_LC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-practical-knowledge/light-colour-and-optics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uck-lc-` here and `ucklc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/practical-and-scientific-knowledge/light-colour-and-optics.ts). Order matches `subtopicOrder`.
 */
export const UCEED_PK_LC_NOTES: Record<string, SubtopicNote> = {
  "uck-lc-colour": UCEED_PK_LC_COLOUR_NOTE,
  "uck-lc-shadows": UCEED_PK_LC_SHADOWS_NOTE,
  "uck-lc-optics": UCEED_PK_LC_OPTICS_NOTE,
};

export const UCEED_PK_LC_SLUGS = Object.keys(UCEED_PK_LC_NOTES);
