import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_RH_POPULATION_NOTE } from "./population";
import { BH_BI_RH_STI_NOTE } from "./sti";
import { BH_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { BH_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-rh-` here and `bhbrh-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "bhb-rh-population": BH_BI_RH_POPULATION_NOTE,
  "bhb-rh-sti": BH_BI_RH_STI_NOTE,
  "bhb-rh-infertility": BH_BI_RH_INFERTILITY_NOTE,
};

export const BH_BI_RH_SLUGS = Object.keys(BH_BI_RH_NOTES);
