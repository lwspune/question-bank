import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_PF_FINANCE_NOTE } from "./finance";
import { KT_SS_PF_REVENUE_NOTE } from "./revenue";
import { KT_SS_PF_BUDGET_NOTE } from "./budget";

export { KT_SS_PF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/public-finance-and-budget/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-pf-` here and `ktxpf-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_PF_NOTES: Record<string, SubtopicNote> = {
  "ktx-pf-finance": KT_SS_PF_FINANCE_NOTE,
  "ktx-pf-revenue": KT_SS_PF_REVENUE_NOTE,
  "ktx-pf-budget": KT_SS_PF_BUDGET_NOTE,
};

export const KT_SS_PF_SLUGS = Object.keys(KT_SS_PF_NOTES);
