import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_LL_ROADWAYS_NOTE } from "./roadways";
import { MT_SS_LL_RAILWAYS_NOTE } from "./railways";
import { MT_SS_LL_WATERWAYS_NOTE } from "./waterways";
import { MT_SS_LL_TRADE_NOTE } from "./trade";

export { MT_SS_LL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/lifelines-of-national-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-ll-` here and `mtxll-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_LL_NOTES: Record<string, SubtopicNote> = {
  "mtx-ll-roadways": MT_SS_LL_ROADWAYS_NOTE,
  "mtx-ll-railways": MT_SS_LL_RAILWAYS_NOTE,
  "mtx-ll-waterways": MT_SS_LL_WATERWAYS_NOTE,
  "mtx-ll-trade": MT_SS_LL_TRADE_NOTE,
};

export const MT_SS_LL_SLUGS = Object.keys(MT_SS_LL_NOTES);
