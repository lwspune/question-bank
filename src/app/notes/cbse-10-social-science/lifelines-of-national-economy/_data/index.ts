import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_LL_ROADWAYS_NOTE } from "./roadways";
import { CT_SS_LL_RAILWAYS_NOTE } from "./railways";
import { CT_SS_LL_WATERWAYS_NOTE } from "./waterways";
import { CT_SS_LL_COMMUNICATION_NOTE } from "./communication";
import { CT_SS_LL_TRADE_NOTE } from "./trade";

export { CT_SS_LL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/lifelines-of-national-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-ll-` here and `ctxll-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_LL_NOTES: Record<string, SubtopicNote> = {
  "ctx-ll-roadways": CT_SS_LL_ROADWAYS_NOTE,
  "ctx-ll-railways": CT_SS_LL_RAILWAYS_NOTE,
  "ctx-ll-waterways": CT_SS_LL_WATERWAYS_NOTE,
  "ctx-ll-communication": CT_SS_LL_COMMUNICATION_NOTE,
  "ctx-ll-trade": CT_SS_LL_TRADE_NOTE,
};

export const CT_SS_LL_SLUGS = Object.keys(CT_SS_LL_NOTES);
