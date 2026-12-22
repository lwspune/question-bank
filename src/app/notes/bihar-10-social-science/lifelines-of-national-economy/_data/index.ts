import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_LL_ROADWAYS_NOTE } from "./roadways";
import { BT_SS_LL_RAILWAYS_NOTE } from "./railways";
import { BT_SS_LL_WATERWAYS_NOTE } from "./waterways";
import { BT_SS_LL_COMMUNICATION_NOTE } from "./communication";
import { BT_SS_LL_TRADE_NOTE } from "./trade";

export { BT_SS_LL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/lifelines-of-national-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-ll-` here and `btxll-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_LL_NOTES: Record<string, SubtopicNote> = {
  "btx-ll-roadways": BT_SS_LL_ROADWAYS_NOTE,
  "btx-ll-railways": BT_SS_LL_RAILWAYS_NOTE,
  "btx-ll-waterways": BT_SS_LL_WATERWAYS_NOTE,
  "btx-ll-communication": BT_SS_LL_COMMUNICATION_NOTE,
  "btx-ll-trade": BT_SS_LL_TRADE_NOTE,
};

export const BT_SS_LL_SLUGS = Object.keys(BT_SS_LL_NOTES);
