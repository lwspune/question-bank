import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_GM_LOCATION_NOTE } from "./location";
import { MPSCG_GM_RELIEF_NOTE } from "./relief";
import { MPSCG_GM_KONKAN_NOTE } from "./konkan";
import { MPSCG_GM_RIVERS_NOTE } from "./rivers";
import { MPSCG_GM_CLIMATE_NOTE } from "./climate";
import { MPSCG_GM_NATURE_NOTE } from "./nature";
import { MPSCG_GM_POWER_NOTE } from "./power";
import { MPSCG_GM_ECONOMY_NOTE } from "./economy";
import { MPSCG_GM_POPULATION_NOTE } from "./population";
import { MPSCG_GM_PLACES_NOTE } from "./places";

export { MPSCG_GEOGRAPHY_OF_MAHARASHTRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-geography/geography-of-maharashtra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-gm-` here and `mpscggm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/geography-of-maharashtra.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_GEOGRAPHY_OF_MAHARASHTRA_NOTES: Record<string, SubtopicNote> = {
  "mpscg-gm-location": MPSCG_GM_LOCATION_NOTE,
  "mpscg-gm-relief": MPSCG_GM_RELIEF_NOTE,
  "mpscg-gm-konkan": MPSCG_GM_KONKAN_NOTE,
  "mpscg-gm-rivers": MPSCG_GM_RIVERS_NOTE,
  "mpscg-gm-climate": MPSCG_GM_CLIMATE_NOTE,
  "mpscg-gm-nature": MPSCG_GM_NATURE_NOTE,
  "mpscg-gm-power": MPSCG_GM_POWER_NOTE,
  "mpscg-gm-economy": MPSCG_GM_ECONOMY_NOTE,
  "mpscg-gm-population": MPSCG_GM_POPULATION_NOTE,
  "mpscg-gm-places": MPSCG_GM_PLACES_NOTE,
};

export const MPSCG_GEOGRAPHY_OF_MAHARASHTRA_SLUGS = Object.keys(MPSCG_GEOGRAPHY_OF_MAHARASHTRA_NOTES);
