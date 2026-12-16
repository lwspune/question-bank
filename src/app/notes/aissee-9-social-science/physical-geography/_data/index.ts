import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PH_EARTH_NOTE } from "./earth";
import { AIS9_PH_LANDFORMS_NOTE } from "./landforms";
import { AIS9_PH_WEATHER_NOTE } from "./weather";

export { AIS9_SSPHYSICAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/physical-geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ph-` here and `ais9ph-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/physical-geography.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSPHYSICAL_NOTES: Record<string, SubtopicNote> = {
  "ais9-ph-earth": AIS9_PH_EARTH_NOTE,
  "ais9-ph-landforms": AIS9_PH_LANDFORMS_NOTE,
  "ais9-ph-weather": AIS9_PH_WEATHER_NOTE,
};

export const AIS9_SSPHYSICAL_SLUGS = Object.keys(AIS9_SSPHYSICAL_NOTES);
