import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_HMO_EUROPE_NOTE } from "./europe";
import { RRU_HMO_REVOLTS_NOTE } from "./revolts";
import { RRU_HMO_ACTS_NOTE } from "./acts";
import { RRU_HMO_REFORM_NOTE } from "./reform";
import { RRU_HMO_NATIONALISM_NOTE } from "./nationalism";
import { RRU_HMO_GANDHI_NOTE } from "./gandhi";

export { RRU_MODERN_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-history/modern-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-hmo-` here and `rruhmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/modern-india.ts). Order matches `subtopicOrder`.
 */
export const RRU_MODERN_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rru-hmo-europe": RRU_HMO_EUROPE_NOTE,
  "rru-hmo-revolts": RRU_HMO_REVOLTS_NOTE,
  "rru-hmo-acts": RRU_HMO_ACTS_NOTE,
  "rru-hmo-reform": RRU_HMO_REFORM_NOTE,
  "rru-hmo-nationalism": RRU_HMO_NATIONALISM_NOTE,
  "rru-hmo-gandhi": RRU_HMO_GANDHI_NOTE,
};

export const RRU_MODERN_INDIA_SLUGS = Object.keys(RRU_MODERN_INDIA_NOTES);
