import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_XMB_MONEY_NOTE } from "./money";
import { RRB_XMB_BUDGET_NOTE } from "./budget";

export { RRB_MONEY_BANKING_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-economics/money-banking/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-xmb-` here and `rrbxmb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/money-banking.ts). Order matches `subtopicOrder`.
 */
export const RRB_MONEY_BANKING_NOTES: Record<string, SubtopicNote> = {
  "rrb-xmb-money": RRB_XMB_MONEY_NOTE,
  "rrb-xmb-budget": RRB_XMB_BUDGET_NOTE,
};

export const RRB_MONEY_BANKING_SLUGS = Object.keys(RRB_MONEY_BANKING_NOTES);
