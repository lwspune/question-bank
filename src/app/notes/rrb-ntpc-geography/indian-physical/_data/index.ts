import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GIP_LOCATION_NOTE } from "./location";
import { RRB_GIP_RELIEF_NOTE } from "./relief";
import { RRB_GIP_RIVERS_NOTE } from "./rivers";
import { RRB_GIP_CLIMATE_NOTE } from "./climate";

export { RRB_INDIAN_PHYSICAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-geography/indian-physical/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-gip-` here and `rrbgip-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/indian-physical.ts). Order matches `subtopicOrder`.
 */
export const RRB_INDIAN_PHYSICAL_NOTES: Record<string, SubtopicNote> = {
  "rrb-gip-location": RRB_GIP_LOCATION_NOTE,
  "rrb-gip-relief": RRB_GIP_RELIEF_NOTE,
  "rrb-gip-rivers": RRB_GIP_RIVERS_NOTE,
  "rrb-gip-climate": RRB_GIP_CLIMATE_NOTE,
};

export const RRB_INDIAN_PHYSICAL_SLUGS = Object.keys(RRB_INDIAN_PHYSICAL_NOTES);
