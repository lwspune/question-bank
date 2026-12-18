import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_GY_HS_PATTERNS_NOTE } from "./patterns";
import { SSC_GY_HS_FACTORS_NOTE } from "./factors";
import { SSC_GY_HS_URBAN_NOTE } from "./urban";

export { SSC_GY_HS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-geography/human-settlements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssy-hs-` here and `ssyhs-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_GY_HS_NOTES: Record<string, SubtopicNote> = {
  "ssy-hs-patterns": SSC_GY_HS_PATTERNS_NOTE,
  "ssy-hs-factors": SSC_GY_HS_FACTORS_NOTE,
  "ssy-hs-urban": SSC_GY_HS_URBAN_NOTE,
};

export const SSC_GY_HS_SLUGS = Object.keys(SSC_GY_HS_NOTES);
