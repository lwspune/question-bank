import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_NV_TYPES_NOTE } from "./types";
import { SSC_GY_NV_DISTRIBUTION_NOTE } from "./distribution";
import { SSC_GY_NV_WILDLIFE_NOTE } from "./wildlife";
import { SSC_GY_NV_CONSERVATION_NOTE } from "./conservation";

export { SSC_GY_NV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/natural-vegetation-and-wildlife/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-nv-` here and `ssynv-` on concept slugs.
 *
 * 4 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_NV_NOTES: Record<string, SubtopicNote> = {
  "ssy-nv-types": SSC_GY_NV_TYPES_NOTE,
  "ssy-nv-distribution": SSC_GY_NV_DISTRIBUTION_NOTE,
  "ssy-nv-wildlife": SSC_GY_NV_WILDLIFE_NOTE,
  "ssy-nv-conservation": SSC_GY_NV_CONSERVATION_NOTE,
};

export const SSC_GY_NV_SLUGS = Object.keys(SSC_GY_NV_NOTES);
