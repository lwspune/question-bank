import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PL_PROFIT_NOTE } from "./profit";
import { AIS9_PL_DISCOUNT_NOTE } from "./discount";

export { AIS9_MAPROFITLOSS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/profit-loss-and-discount/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-pl-` here and `ais9pl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/profit-loss-and-discount.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MAPROFITLOSS_NOTES: Record<string, SubtopicNote> = {
  "ais9-pl-profit": AIS9_PL_PROFIT_NOTE,
  "ais9-pl-discount": AIS9_PL_DISCOUNT_NOTE,
};

export const AIS9_MAPROFITLOSS_SLUGS = Object.keys(AIS9_MAPROFITLOSS_NOTES);
