import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_MC_EXCHANGE_NOTE } from "./exchange";
import { BT_SS_MC_MODERN_NOTE } from "./modern";
import { BT_SS_MC_FORMAL_NOTE } from "./formal";

export { BT_SS_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/money-and-credit/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-mc-` here and `btxmc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_MC_NOTES: Record<string, SubtopicNote> = {
  "btx-mc-exchange": BT_SS_MC_EXCHANGE_NOTE,
  "btx-mc-modern": BT_SS_MC_MODERN_NOTE,
  "btx-mc-formal": BT_SS_MC_FORMAL_NOTE,
};

export const BT_SS_MC_SLUGS = Object.keys(BT_SS_MC_NOTES);
