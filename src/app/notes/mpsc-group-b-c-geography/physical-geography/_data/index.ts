import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_PG_EARTH_NOTE } from "./earth";
import { MPSCG_PG_ATMOSPHERE_NOTE } from "./atmosphere";

export { MPSCG_PHYSICAL_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-geography/physical-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-pg-` here and `mpscgpg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/physical-geography.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_PHYSICAL_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-pg-earth": MPSCG_PG_EARTH_NOTE,
  "mpscg-pg-atmosphere": MPSCG_PG_ATMOSPHERE_NOTE,
};

export const MPSCG_PHYSICAL_GEOGRAPHY_SLUGS = Object.keys(MPSCG_PHYSICAL_GEOGRAPHY_NOTES);
