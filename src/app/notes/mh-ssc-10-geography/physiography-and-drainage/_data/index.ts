import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_PD_DIVISIONS_NOTE } from "./divisions";
import { SSC_GY_PD_RELIEF_NOTE } from "./relief";
import { SSC_GY_PD_COASTS_NOTE } from "./coasts";
import { SSC_GY_PD_RIVERS_NOTE } from "./rivers";

export { SSC_GY_PD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/physiography-and-drainage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-pd-` here and `ssypd-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_PD_NOTES: Record<string, SubtopicNote> = {
  "ssy-pd-divisions": SSC_GY_PD_DIVISIONS_NOTE,
  "ssy-pd-relief": SSC_GY_PD_RELIEF_NOTE,
  "ssy-pd-coasts": SSC_GY_PD_COASTS_NOTE,
  "ssy-pd-rivers": SSC_GY_PD_RIVERS_NOTE,
};

export const SSC_GY_PD_SLUGS = Object.keys(SSC_GY_PD_NOTES);
