import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_MC_MEDIUM_NOTE } from "./medium";
import { RT_SS_MC_CURRENCY_NOTE } from "./currency";
import { RT_SS_MC_LENDING_NOTE } from "./lending";
import { RT_SS_MC_SITUATIONS_NOTE } from "./situations";
import { RT_SS_MC_FORMAL_NOTE } from "./formal";
import { RT_SS_MC_SHG_NOTE } from "./shg";

export { RT_SS_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/money-and-credit/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-mc-` here and `rtxmc-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_MC_NOTES: Record<string, SubtopicNote> = {
  "rtx-mc-medium": RT_SS_MC_MEDIUM_NOTE,
  "rtx-mc-currency": RT_SS_MC_CURRENCY_NOTE,
  "rtx-mc-lending": RT_SS_MC_LENDING_NOTE,
  "rtx-mc-situations": RT_SS_MC_SITUATIONS_NOTE,
  "rtx-mc-formal": RT_SS_MC_FORMAL_NOTE,
  "rtx-mc-shg": RT_SS_MC_SHG_NOTE,
};

export const RT_SS_MC_SLUGS = Object.keys(RT_SS_MC_NOTES);
