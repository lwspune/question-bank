import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_LE_EXTENT_NOTE } from "./extent";
import { SSC_GY_LE_NEIGHBOURS_NOTE } from "./neighbours";
import { SSC_GY_LE_COASTAL_NOTE } from "./coastal";
import { SSC_GY_LE_STATES_NOTE } from "./states";
import { SSC_GY_LE_HISTORY_NOTE } from "./history";
import { SSC_GY_LE_COLONY_NOTE } from "./colony";
import { SSC_GY_LE_AREA_NOTE } from "./area";
import { SSC_GY_LE_COMPARE_NOTE } from "./compare";

export { SSC_GY_LE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/location-and-extent/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-le-` here and `ssyle-` on concept slugs.
 *
 * 8 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_LE_NOTES: Record<string, SubtopicNote> = {
  "ssy-le-extent": SSC_GY_LE_EXTENT_NOTE,
  "ssy-le-neighbours": SSC_GY_LE_NEIGHBOURS_NOTE,
  "ssy-le-coastal": SSC_GY_LE_COASTAL_NOTE,
  "ssy-le-states": SSC_GY_LE_STATES_NOTE,
  "ssy-le-history": SSC_GY_LE_HISTORY_NOTE,
  "ssy-le-colony": SSC_GY_LE_COLONY_NOTE,
  "ssy-le-area": SSC_GY_LE_AREA_NOTE,
  "ssy-le-compare": SSC_GY_LE_COMPARE_NOTE,
};

export const SSC_GY_LE_SLUGS = Object.keys(SSC_GY_LE_NOTES);
