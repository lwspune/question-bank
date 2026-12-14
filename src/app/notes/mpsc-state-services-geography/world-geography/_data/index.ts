import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_WG_COUNTRIES_NOTE } from "./countries";
import { MPSCS_WG_PHYSICAL_NOTE } from "./physical";

export { MPSCS_WORLD_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-geography/world-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-wg-` here and `mpscswg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/world-geography.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_WORLD_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-wg-countries": MPSCS_WG_COUNTRIES_NOTE,
  "mpscs-wg-physical": MPSCS_WG_PHYSICAL_NOTE,
};

export const MPSCS_WORLD_GEOGRAPHY_SLUGS = Object.keys(MPSCS_WORLD_GEOGRAPHY_NOTES);
