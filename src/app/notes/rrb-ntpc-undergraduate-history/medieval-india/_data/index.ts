import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_HME_KINGDOMS_NOTE } from "./kingdoms";
import { RRU_HME_SULTANATE_NOTE } from "./sultanate";
import { RRU_HME_MUGHALS_NOTE } from "./mughals";
import { RRU_HME_CULTURE_NOTE } from "./culture";

export { RRU_MEDIEVAL_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-history/medieval-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-hme-` here and `rruhme-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/medieval-india.ts). Order matches `subtopicOrder`.
 */
export const RRU_MEDIEVAL_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rru-hme-kingdoms": RRU_HME_KINGDOMS_NOTE,
  "rru-hme-sultanate": RRU_HME_SULTANATE_NOTE,
  "rru-hme-mughals": RRU_HME_MUGHALS_NOTE,
  "rru-hme-culture": RRU_HME_CULTURE_NOTE,
};

export const RRU_MEDIEVAL_INDIA_SLUGS = Object.keys(RRU_MEDIEVAL_INDIA_NOTES);
