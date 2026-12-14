import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_MB_MONEY_NOTE } from "./money";

export { MPSCS_MONEY_BANKING_AND_FINANCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-economics/money-banking-and-finance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-mb-` here and `mpscsmb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/money-banking-and-finance.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_MONEY_BANKING_AND_FINANCE_NOTES: Record<string, SubtopicNote> = {
  "mpscs-mb-money": MPSCS_MB_MONEY_NOTE,
};

export const MPSCS_MONEY_BANKING_AND_FINANCE_SLUGS = Object.keys(MPSCS_MONEY_BANKING_AND_FINANCE_NOTES);
