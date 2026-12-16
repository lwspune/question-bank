import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_PL_PRICE_NOTE } from "./price";

export { AIS6_PROFIT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/profit-and-loss/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-pl-` here and `ais6pl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/profit-and-loss.ts). Order matches `subtopicOrder`.
 */
export const AIS6_PROFIT_NOTES: Record<string, SubtopicNote> = {
  "ais6-pl-price": AIS6_PL_PRICE_NOTE,
};

export const AIS6_PROFIT_SLUGS = Object.keys(AIS6_PROFIT_NOTES);
