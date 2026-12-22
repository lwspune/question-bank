import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_RH_POPULATION_NOTE } from "./population";
import { RJ_BI_RH_STI_NOTE } from "./sti";
import { RJ_BI_RH_INFERTILITY_NOTE } from "./infertility";

export { RJ_BI_RH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/reproductive-health/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-rh-` here and `rjbrh-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_RH_NOTES: Record<string, SubtopicNote> = {
  "rjb-rh-population": RJ_BI_RH_POPULATION_NOTE,
  "rjb-rh-sti": RJ_BI_RH_STI_NOTE,
  "rjb-rh-infertility": RJ_BI_RH_INFERTILITY_NOTE,
};

export const RJ_BI_RH_SLUGS = Object.keys(RJ_BI_RH_NOTES);
