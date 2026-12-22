import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_SF_ANIMAL_NOTE } from "./animal";
import { BH_BI_SF_PLANT_NOTE } from "./plant";
import { BH_BI_SF_TISSUE_NOTE } from "./tissue";

export { BH_BI_SF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/strategies-for-enhancement-in-food-production/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-sf-` here and `bhbsf-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_SF_NOTES: Record<string, SubtopicNote> = {
  "bhb-sf-animal": BH_BI_SF_ANIMAL_NOTE,
  "bhb-sf-plant": BH_BI_SF_PLANT_NOTE,
  "bhb-sf-tissue": BH_BI_SF_TISSUE_NOTE,
};

export const BH_BI_SF_SLUGS = Object.keys(BH_BI_SF_NOTES);
