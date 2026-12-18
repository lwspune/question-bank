import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_TT_TOURISM_NOTE } from "./tourism";
import { SSC_GY_TT_ECONOMY_NOTE } from "./economy";
import { SSC_GY_TT_TRANSPORT_NOTE } from "./transport";
import { SSC_GY_TT_COMMUNICATION_NOTE } from "./communication";

export { SSC_GY_TT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/tourism-transport-and-communication/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-tt-` here and `ssytt-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_TT_NOTES: Record<string, SubtopicNote> = {
  "ssy-tt-tourism": SSC_GY_TT_TOURISM_NOTE,
  "ssy-tt-economy": SSC_GY_TT_ECONOMY_NOTE,
  "ssy-tt-transport": SSC_GY_TT_TRANSPORT_NOTE,
  "ssy-tt-communication": SSC_GY_TT_COMMUNICATION_NOTE,
};

export const SSC_GY_TT_SLUGS = Object.keys(SSC_GY_TT_NOTES);
