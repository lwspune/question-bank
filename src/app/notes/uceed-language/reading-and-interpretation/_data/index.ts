import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_LA_RI_PASSAGES_NOTE } from "./passages";
import { UCEED_LA_RI_POEMS_NOTE } from "./poems";
import { UCEED_LA_RI_DESIGN_NOTE } from "./design";

export { UCEED_LA_RI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-language/reading-and-interpretation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ucl-ri-` here and `uclri-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/language/reading-and-interpretation.ts). Order matches `subtopicOrder`.
 */
export const UCEED_LA_RI_NOTES: Record<string, SubtopicNote> = {
  "ucl-ri-passages": UCEED_LA_RI_PASSAGES_NOTE,
  "ucl-ri-poems": UCEED_LA_RI_POEMS_NOTE,
  "ucl-ri-design": UCEED_LA_RI_DESIGN_NOTE,
};

export const UCEED_LA_RI_SLUGS = Object.keys(UCEED_LA_RI_NOTES);
