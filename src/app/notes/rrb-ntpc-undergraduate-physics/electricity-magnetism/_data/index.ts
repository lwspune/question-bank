import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_FEM_POWER_NOTE } from "./power";

export { RRU_ELECTRICITY_MAGNETISM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/electricity-magnetism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-fem-` here and `rrufem-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/electricity-magnetism.ts). Order matches `subtopicOrder`.
 */
export const RRU_ELECTRICITY_MAGNETISM_NOTES: Record<string, SubtopicNote> = {
  "rru-fem-power": RRU_FEM_POWER_NOTE,
};

export const RRU_ELECTRICITY_MAGNETISM_SLUGS = Object.keys(RRU_ELECTRICITY_MAGNETISM_NOTES);
