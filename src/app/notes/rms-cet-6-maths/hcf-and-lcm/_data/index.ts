import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_HL_HCF_NOTE } from "./hcf";
import { RMS6_HL_LCM_NOTE } from "./lcm";
import { RMS6_HL_PRODUCT_NOTE } from "./product";

export { RMS6_HCF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/hcf-and-lcm/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-hl-` here and `rms6hl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/hcf-and-lcm.ts). Order matches `subtopicOrder`.
 */
export const RMS6_HCF_NOTES: Record<string, SubtopicNote> = {
  "rms6-hl-hcf": RMS6_HL_HCF_NOTE,
  "rms6-hl-lcm": RMS6_HL_LCM_NOTE,
  "rms6-hl-product": RMS6_HL_PRODUCT_NOTE,
};

export const RMS6_HCF_SLUGS = Object.keys(RMS6_HCF_NOTES);
