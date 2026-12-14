import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_HG_POPULATION_NOTE } from "./population";
import { MPSCG_HG_SETTLEMENTS_NOTE } from "./settlements";

export { MPSCG_HUMAN_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-geography/human-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-hg-` here and `mpscghg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/human-geography.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_HUMAN_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-hg-population": MPSCG_HG_POPULATION_NOTE,
  "mpscg-hg-settlements": MPSCG_HG_SETTLEMENTS_NOTE,
};

export const MPSCG_HUMAN_GEOGRAPHY_SLUGS = Object.keys(MPSCG_HUMAN_GEOGRAPHY_NOTES);
