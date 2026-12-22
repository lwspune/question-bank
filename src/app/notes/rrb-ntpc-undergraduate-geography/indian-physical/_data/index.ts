import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GIP_LOCATION_NOTE } from "./location";
import { RRU_GIP_RELIEF_NOTE } from "./relief";
import { RRU_GIP_RIVERS_NOTE } from "./rivers";
import { RRU_GIP_CLIMATE_NOTE } from "./climate";
import { RRU_GIP_FORESTS_NOTE } from "./forests";

export { RRU_INDIAN_PHYSICAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-geography/indian-physical/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-gip-` here and `rrugip-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/indian-physical.ts). Order matches `subtopicOrder`.
 */
export const RRU_INDIAN_PHYSICAL_NOTES: Record<string, SubtopicNote> = {
  "rru-gip-location": RRU_GIP_LOCATION_NOTE,
  "rru-gip-relief": RRU_GIP_RELIEF_NOTE,
  "rru-gip-rivers": RRU_GIP_RIVERS_NOTE,
  "rru-gip-climate": RRU_GIP_CLIMATE_NOTE,
  "rru-gip-forests": RRU_GIP_FORESTS_NOTE,
};

export const RRU_INDIAN_PHYSICAL_SLUGS = Object.keys(RRU_INDIAN_PHYSICAL_NOTES);
