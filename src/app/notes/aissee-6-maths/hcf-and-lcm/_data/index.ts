import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_HL_FIND_NOTE } from "./find";
import { AIS6_HL_PRODUCT_NOTE } from "./product";

export { AIS6_HCF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/hcf-and-lcm/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-hl-` here and `ais6hl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/hcf-and-lcm.ts). Order matches `subtopicOrder`.
 */
export const AIS6_HCF_NOTES: Record<string, SubtopicNote> = {
  "ais6-hl-find": AIS6_HL_FIND_NOTE,
  "ais6-hl-product": AIS6_HL_PRODUCT_NOTE,
};

export const AIS6_HCF_SLUGS = Object.keys(AIS6_HCF_NOTES);
