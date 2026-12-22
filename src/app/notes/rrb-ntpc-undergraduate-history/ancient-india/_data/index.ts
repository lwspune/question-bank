import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_HAN_PREHISTORY_NOTE } from "./prehistory";
import { RRU_HAN_HARAPPA_NOTE } from "./harappa";
import { RRU_HAN_VEDIC_NOTE } from "./vedic";
import { RRU_HAN_MAURYAS_NOTE } from "./mauryas";
import { RRU_HAN_SANGAM_NOTE } from "./sangam";
import { RRU_HAN_GUPTAS_NOTE } from "./guptas";

export { RRU_ANCIENT_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-history/ancient-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-han-` here and `rruhan-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/ancient-india.ts). Order matches `subtopicOrder`.
 */
export const RRU_ANCIENT_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rru-han-prehistory": RRU_HAN_PREHISTORY_NOTE,
  "rru-han-harappa": RRU_HAN_HARAPPA_NOTE,
  "rru-han-vedic": RRU_HAN_VEDIC_NOTE,
  "rru-han-mauryas": RRU_HAN_MAURYAS_NOTE,
  "rru-han-sangam": RRU_HAN_SANGAM_NOTE,
  "rru-han-guptas": RRU_HAN_GUPTAS_NOTE,
};

export const RRU_ANCIENT_INDIA_SLUGS = Object.keys(RRU_ANCIENT_INDIA_NOTES);
