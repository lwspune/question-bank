import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_FUN_UNITS_NOTE } from "./units";

export { RRU_UNITS_MEASUREMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-physics/units-measurement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-fun-` here and `rrufun-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/units-measurement.ts). Order matches `subtopicOrder`.
 */
export const RRU_UNITS_MEASUREMENT_NOTES: Record<string, SubtopicNote> = {
  "rru-fun-units": RRU_FUN_UNITS_NOTE,
};

export const RRU_UNITS_MEASUREMENT_SLUGS = Object.keys(RRU_UNITS_MEASUREMENT_NOTES);
