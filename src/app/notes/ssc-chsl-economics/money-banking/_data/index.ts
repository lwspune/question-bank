import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_XMB_BANKING_NOTE } from "./banking";
import { CHSL_XMB_BUDGET_NOTE } from "./budget";

export { CHSL_MONEY_BANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-economics/money-banking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-xmb-` here and `chslxmb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/money-banking.ts). Order matches `subtopicOrder`.
 */
export const CHSL_MONEY_BANKING_NOTES: Record<string, SubtopicNote> = {
  "chsl-xmb-banking": CHSL_XMB_BANKING_NOTE,
  "chsl-xmb-budget": CHSL_XMB_BUDGET_NOTE,
};

export const CHSL_MONEY_BANKING_SLUGS = Object.keys(CHSL_MONEY_BANKING_NOTES);
