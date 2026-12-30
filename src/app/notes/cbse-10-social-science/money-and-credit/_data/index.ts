import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_MC_MEDIUM_NOTE } from "./medium";
import { CT_SS_MC_CURRENCY_NOTE } from "./currency";
import { CT_SS_MC_LENDING_NOTE } from "./lending";
import { CT_SS_MC_SITUATIONS_NOTE } from "./situations";
import { CT_SS_MC_TERMS_NOTE } from "./terms";
import { CT_SS_MC_FORMAL_NOTE } from "./formal";
import { CT_SS_MC_SHG_NOTE } from "./shg";

export { CT_SS_MC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/money-and-credit/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-mc-` here and `ctxmc-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_MC_NOTES: Record<string, SubtopicNote> = {
  "ctx-mc-medium": CT_SS_MC_MEDIUM_NOTE,
  "ctx-mc-currency": CT_SS_MC_CURRENCY_NOTE,
  "ctx-mc-lending": CT_SS_MC_LENDING_NOTE,
  "ctx-mc-situations": CT_SS_MC_SITUATIONS_NOTE,
  "ctx-mc-terms": CT_SS_MC_TERMS_NOTE,
  "ctx-mc-formal": CT_SS_MC_FORMAL_NOTE,
  "ctx-mc-shg": CT_SS_MC_SHG_NOTE,
};

export const CT_SS_MC_SLUGS = Object.keys(CT_SS_MC_NOTES);
