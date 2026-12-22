import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_XIE_PLANS_NOTE } from "./plans";
import { CHSL_XIE_TRADE_NOTE } from "./trade";

export { CHSL_INDIAN_ECONOMY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-economics/indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-xie-` here and `chslxie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/indian-economy.ts). Order matches `subtopicOrder`.
 */
export const CHSL_INDIAN_ECONOMY_NOTES: Record<string, SubtopicNote> = {
  "chsl-xie-plans": CHSL_XIE_PLANS_NOTE,
  "chsl-xie-trade": CHSL_XIE_TRADE_NOTE,
};

export const CHSL_INDIAN_ECONOMY_SLUGS = Object.keys(CHSL_INDIAN_ECONOMY_NOTES);
