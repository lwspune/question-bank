import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_GW_PLACES_NOTE } from "./places";

export { RMS9_GEOGRAPHY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-social-science/geography-of-india-and-the-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-gw-` here and `rms9gw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/geography-of-india-and-the-world.ts). Order matches `subtopicOrder`.
 */
export const RMS9_GEOGRAPHY_NOTES: Record<string, SubtopicNote> = {
  "rms9-gw-places": RMS9_GW_PLACES_NOTE,
};

export const RMS9_GEOGRAPHY_SLUGS = Object.keys(RMS9_GEOGRAPHY_NOTES);
