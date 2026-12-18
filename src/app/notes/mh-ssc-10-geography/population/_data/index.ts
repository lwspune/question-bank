import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_PO_DENSITY_NOTE } from "./density";
import { SSC_GY_PO_GROWTH_NOTE } from "./growth";
import { SSC_GY_PO_INDICATORS_NOTE } from "./indicators";

export { SSC_GY_PO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/population/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-po-` here and `ssypo-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_PO_NOTES: Record<string, SubtopicNote> = {
  "ssy-po-density": SSC_GY_PO_DENSITY_NOTE,
  "ssy-po-growth": SSC_GY_PO_GROWTH_NOTE,
  "ssy-po-indicators": SSC_GY_PO_INDICATORS_NOTE,
};

export const SSC_GY_PO_SLUGS = Object.keys(SSC_GY_PO_NOTES);
