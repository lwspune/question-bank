import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_XMB_BANKING_NOTE } from "./banking";
import { RRU_XMB_BUDGET_NOTE } from "./budget";

export { RRU_MONEY_BANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-economics/money-banking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-xmb-` here and `rruxmb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/money-banking.ts). Order matches `subtopicOrder`.
 */
export const RRU_MONEY_BANKING_NOTES: Record<string, SubtopicNote> = {
  "rru-xmb-banking": RRU_XMB_BANKING_NOTE,
  "rru-xmb-budget": RRU_XMB_BUDGET_NOTE,
};

export const RRU_MONEY_BANKING_SLUGS = Object.keys(RRU_MONEY_BANKING_NOTES);
