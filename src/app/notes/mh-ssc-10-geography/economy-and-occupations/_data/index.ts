import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_EO_ECONOMY_NOTE } from "./economy";
import { SSC_GY_EO_SECTORS_NOTE } from "./sectors";
import { SSC_GY_EO_AGRICULTURE_NOTE } from "./agriculture";
import { SSC_GY_EO_INDUSTRIES_NOTE } from "./industries";

export { SSC_GY_EO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/economy-and-occupations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-eo-` here and `ssyeo-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_EO_NOTES: Record<string, SubtopicNote> = {
  "ssy-eo-economy": SSC_GY_EO_ECONOMY_NOTE,
  "ssy-eo-sectors": SSC_GY_EO_SECTORS_NOTE,
  "ssy-eo-agriculture": SSC_GY_EO_AGRICULTURE_NOTE,
  "ssy-eo-industries": SSC_GY_EO_INDUSTRIES_NOTE,
};

export const SSC_GY_EO_SLUGS = Object.keys(SSC_GY_EO_NOTES);
