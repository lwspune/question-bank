import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_TE_NATURE_NOTE } from "./nature";
import { HSC_GE_TE_TRANSPORT_NOTE } from "./transport";
import { HSC_GE_TE_TRADE_NOTE } from "./trade";
import { HSC_GE_TE_TOURISM_NOTE } from "./tourism";
import { HSC_GE_TE_QUATERNARY_NOTE } from "./quaternary";

export { HSC_GE_TE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/tertiary-economic-activities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-te-` here and `hscgte-` on concept slugs.
 *
 * 5 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_TE_NOTES: Record<string, SubtopicNote> = {
  "hscg-te-nature": HSC_GE_TE_NATURE_NOTE,
  "hscg-te-transport": HSC_GE_TE_TRANSPORT_NOTE,
  "hscg-te-trade": HSC_GE_TE_TRADE_NOTE,
  "hscg-te-tourism": HSC_GE_TE_TOURISM_NOTE,
  "hscg-te-quaternary": HSC_GE_TE_QUATERNARY_NOTE,
};

export const HSC_GE_TE_SLUGS = Object.keys(HSC_GE_TE_NOTES);
