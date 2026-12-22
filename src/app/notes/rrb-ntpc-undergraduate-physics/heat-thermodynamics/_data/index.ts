import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_FHT_TRANSFER_NOTE } from "./transfer";

export { RRU_HEAT_THERMODYNAMICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/heat-thermodynamics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-fht-` here and `rrufht-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/heat-thermodynamics.ts). Order matches `subtopicOrder`.
 */
export const RRU_HEAT_THERMODYNAMICS_NOTES: Record<string, SubtopicNote> = {
  "rru-fht-transfer": RRU_FHT_TRANSFER_NOTE,
};

export const RRU_HEAT_THERMODYNAMICS_SLUGS = Object.keys(RRU_HEAT_THERMODYNAMICS_NOTES);
