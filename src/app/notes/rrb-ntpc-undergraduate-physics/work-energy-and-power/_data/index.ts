import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_WE_ENERGY_NOTE } from "./energy";

export { RRU_WORK_ENERGY_AND_POWER_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/work-energy-and-power/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-we-` here and `rruwe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/work-energy-and-power.ts). Order matches `subtopicOrder`.
 */
export const RRU_WORK_ENERGY_AND_POWER_NOTES: Record<string, SubtopicNote> = {
  "rru-we-energy": RRU_WE_ENERGY_NOTE,
};

export const RRU_WORK_ENERGY_AND_POWER_SLUGS = Object.keys(RRU_WORK_ENERGY_AND_POWER_NOTES);
