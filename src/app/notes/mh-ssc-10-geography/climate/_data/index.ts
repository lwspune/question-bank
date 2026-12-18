import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_CL_FACTORS_NOTE } from "./factors";
import { SSC_GY_CL_WINDS_NOTE } from "./winds";
import { SSC_GY_CL_DISTRIBUTION_NOTE } from "./distribution";
import { SSC_GY_CL_REGIONS_NOTE } from "./regions";

export { SSC_GY_CL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/climate/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-cl-` here and `ssycl-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_CL_NOTES: Record<string, SubtopicNote> = {
  "ssy-cl-factors": SSC_GY_CL_FACTORS_NOTE,
  "ssy-cl-winds": SSC_GY_CL_WINDS_NOTE,
  "ssy-cl-distribution": SSC_GY_CL_DISTRIBUTION_NOTE,
  "ssy-cl-regions": SSC_GY_CL_REGIONS_NOTE,
};

export const SSC_GY_CL_SLUGS = Object.keys(SSC_GY_CL_NOTES);
