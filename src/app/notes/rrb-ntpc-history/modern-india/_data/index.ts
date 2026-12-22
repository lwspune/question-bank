import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_HMO_EUROPEANS_NOTE } from "./europeans";
import { RRB_HMO_ACTS_NOTE } from "./acts";
import { RRB_HMO_REVOLTS_NOTE } from "./revolts";
import { RRB_HMO_REFORM_NOTE } from "./reform";
import { RRB_HMO_NATIONALISM_NOTE } from "./nationalism";
import { RRB_HMO_GANDHI_NOTE } from "./gandhi";
import { RRB_HMO_CULTURE_NOTE } from "./culture";

export { RRB_MODERN_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-history/modern-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-hmo-` here and `rrbhmo-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/modern-india.ts). Order matches `subtopicOrder`.
 */
export const RRB_MODERN_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rrb-hmo-europeans": RRB_HMO_EUROPEANS_NOTE,
  "rrb-hmo-acts": RRB_HMO_ACTS_NOTE,
  "rrb-hmo-revolts": RRB_HMO_REVOLTS_NOTE,
  "rrb-hmo-reform": RRB_HMO_REFORM_NOTE,
  "rrb-hmo-nationalism": RRB_HMO_NATIONALISM_NOTE,
  "rrb-hmo-gandhi": RRB_HMO_GANDHI_NOTE,
  "rrb-hmo-culture": RRB_HMO_CULTURE_NOTE,
};

export const RRB_MODERN_INDIA_SLUGS = Object.keys(RRB_MODERN_INDIA_NOTES);
