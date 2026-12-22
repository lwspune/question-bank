import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_MC_EXCHANGE_NOTE } from "./exchange";
import { MT_SS_MC_MODERN_NOTE } from "./modern";
import { MT_SS_MC_BANKS_NOTE } from "./banks";
import { MT_SS_MC_SITUATIONS_NOTE } from "./situations";
import { MT_SS_MC_TERMS_NOTE } from "./terms";
import { MT_SS_MC_FORMAL_NOTE } from "./formal";

export { MT_SS_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/money-and-credit/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-mc-` here and `mtxmc-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_MC_NOTES: Record<string, SubtopicNote> = {
  "mtx-mc-exchange": MT_SS_MC_EXCHANGE_NOTE,
  "mtx-mc-modern": MT_SS_MC_MODERN_NOTE,
  "mtx-mc-banks": MT_SS_MC_BANKS_NOTE,
  "mtx-mc-situations": MT_SS_MC_SITUATIONS_NOTE,
  "mtx-mc-terms": MT_SS_MC_TERMS_NOTE,
  "mtx-mc-formal": MT_SS_MC_FORMAL_NOTE,
};

export const MT_SS_MC_SLUGS = Object.keys(MT_SS_MC_NOTES);
