import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_GW_PLACES_NOTE } from "./places";

export { AIS9_SSPLACES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/geography-of-india-and-the-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-gw-` here and `ais9gw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/geography-of-india-and-the-world.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSPLACES_NOTES: Record<string, SubtopicNote> = {
  "ais9-gw-places": AIS9_GW_PLACES_NOTE,
};

export const AIS9_SSPLACES_SLUGS = Object.keys(AIS9_SSPLACES_NOTES);
