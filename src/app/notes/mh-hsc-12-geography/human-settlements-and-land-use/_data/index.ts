import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_HS_FACTORS_NOTE } from "./factors";
import { HSC_GE_HS_TYPES_NOTE } from "./types";
import { HSC_GE_HS_PATTERNS_NOTE } from "./patterns";
import { HSC_GE_HS_URBAN_TYPES_NOTE } from "./urban-types";
import { HSC_GE_HS_RURAL_LAND_NOTE } from "./rural-land";
import { HSC_GE_HS_URBAN_LAND_NOTE } from "./urban-land";
import { HSC_GE_HS_FRINGE_NOTE } from "./fringe";

export { HSC_GE_HS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/human-settlements-and-land-use/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-hs-` here and `hscghs-` on concept slugs.
 *
 * 7 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_HS_NOTES: Record<string, SubtopicNote> = {
  "hscg-hs-factors": HSC_GE_HS_FACTORS_NOTE,
  "hscg-hs-types": HSC_GE_HS_TYPES_NOTE,
  "hscg-hs-patterns": HSC_GE_HS_PATTERNS_NOTE,
  "hscg-hs-urban-types": HSC_GE_HS_URBAN_TYPES_NOTE,
  "hscg-hs-rural-land": HSC_GE_HS_RURAL_LAND_NOTE,
  "hscg-hs-urban-land": HSC_GE_HS_URBAN_LAND_NOTE,
  "hscg-hs-fringe": HSC_GE_HS_FRINGE_NOTE,
};

export const HSC_GE_HS_SLUGS = Object.keys(HSC_GE_HS_NOTES);
